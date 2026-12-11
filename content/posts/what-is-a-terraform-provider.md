---
title: "What is a Terraform provider? A tour through my own infrastructure"
dek: "Terraform can't talk to AWS on its own. Providers do the talking. Here's how they work, using the real code from my 30-day Terraform challenge."
section: tech
date: 2026-12-11
topics: [Infrastructure]
cover: tech-rack
---

When I started my 30-day Terraform challenge, I treated the `provider` block as boilerplate: copy it from a tutorial, change the region, move on. It wasn't until I opened my lock file and found providers I'd never asked for that I went back and learnt what providers actually are.

This post explains providers using the real code from my project, [terraform-infra](https://github.com/kiche-allan/terraform-infra): an S3 setup, a web cluster module, an EKS cluster and some Kubernetes workloads on top.

## The short answer

Terraform on its own only knows how to read your `.tf` files, work out a plan and keep track of state. It has no idea how to create an S3 bucket or a Kubernetes deployment.

**A provider is a plugin that translates your Terraform code into API calls for one platform.** The AWS provider knows the AWS APIs. The Kubernetes provider knows the Kubernetes API. Terraform Core does the planning; providers do the talking.

Think of Terraform Core as the project manager and providers as the specialists who actually speak to each platform.

==Terraform Core plans. Providers talk to the outside world.==

## What a provider gives you

Every provider brings three things:

1. **Resources** you can create and manage, like `aws_s3_bucket` or `kubernetes_deployment`.
2. **Data sources** you can read but don't manage, like `aws_vpc`.
3. **Authentication**: how it logs in to the platform.

You can usually tell which provider owns something from its prefix. In my project, `aws_s3_bucket` belongs to the AWS provider, `random_id` to the random provider and `kubernetes_namespace` to the Kubernetes provider.

## Step 1: declare what you need

This is the `terraform` block from my `backend.tf`:

```hcl
terraform {
  required_version = ">= 1.0.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.0"
    }
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "~> 2.0"
    }
  }
}
```

Each entry has two parts:

- **`source`** says where to download it: `hashicorp/aws` means the `aws` provider published by HashiCorp on the [Terraform Registry](https://registry.terraform.io/browse/providers).
- **`version`** says which versions you'll accept.

Notice there are two different versions here. `required_version` is for Terraform itself. Each provider has its own version, released on its own schedule. They're maintained separately, so they can drift apart, which is exactly why you pin them.

## Step 2: configure it

Declaring a provider downloads it. Configuring it tells it how to behave. My AWS provider is about as simple as it gets:

```hcl
provider "aws" {
  region = var.aws_region   # us-west-2 in my tfvars
}
```

There are no access keys in this file, on purpose. The provider finds credentials on its own: from environment variables (which my GitHub Actions pipeline sets from repository secrets), or from `aws configure` on my laptop. Never paste keys into a provider block. They end up in Git, and from Git they end up everywhere.

## Version constraints, in plain words

The `~>` operator confused me at first. It means "this version, and newer, but don't move the leftmost number I gave you":

| Constraint | Allows | Blocks |
|---|---|---|
| `= 5.31.0` | exactly 5.31.0 | everything else |
| `>= 2.10.0` | 2.10.0 and anything newer | older versions |
| `~> 5.0` | 5.0, 5.31, 5.100 | 6.0 and above |
| `~> 6.7.0` | 6.7.1, 6.7.9 | 6.8 and above |

`~> 5.0` was a good choice for me: I get bug fixes and new resources across 5.x, but a major release, which can break things, won't sneak in.

## The lock file: what actually got installed

When you run `terraform init`, Terraform downloads the providers and records the exact versions in `.terraform.lock.hcl`. Mine says:

```hcl
provider "registry.terraform.io/hashicorp/aws" {
  version     = "5.100.0"
  constraints = "~> 5.0"
  ...
}
```

So the constraint said "any 5.x", and the lock file says "5.100.0, specifically". Commit this file. It means my laptop, my CI pipeline and anyone who clones the repo all get the same provider, not whatever happened to be newest that day. To move to a newer version on purpose, run `terraform init -upgrade`.

## The surprise: providers I never asked for

My `backend.tf` declares three providers. My lock file lists six:

| Provider | Version | Who asked for it |
|---|---|---|
| `aws` | 5.100.0 | me |
| `random` | 3.9.0 | me |
| `kubernetes` | 2.38.0 | me, and the EKS module |
| `tls` | 4.4.0 | the EKS module |
| `time` | 0.14.1 | the EKS module |
| `cloudinit` | 2.4.0 | the EKS module |

The extra three came from the community EKS module I used (`terraform-aws-modules/eks/aws`). Modules declare their own provider requirements, and Terraform merges them with yours. That's why the lock file shows the Kubernetes provider with *two* constraints, `~> 2.0, >= 2.10.0`: mine and the module's. Terraform picks a version that satisfies both.

Run `terraform providers` in your project and you'll see this tree for yourself. It's a good habit before adding any big module: know what you're pulling in.

## Three providers, three jobs

My project is a nice example of how different providers can be.

**AWS: talks to a cloud.** It creates the S3 buckets and security groups and reads my default VPC:

```hcl
data "aws_vpc" "default" {
  default = true
}
```

**random: talks to nothing at all.** It runs entirely inside Terraform. I use it to make bucket names unique, since S3 names must be unique worldwide:

```hcl
resource "random_id" "bucket_suffix" {
  byte_length = 4
}

resource "aws_s3_bucket" "app_storage" {
  for_each = toset(var.bucket_names)
  bucket   = "${var.environment}-${each.value}-${random_id.bucket_suffix.hex}"
}
```

The suffix is generated once and saved in state, so it doesn't change on every apply.

**Kubernetes: configured by another provider's output.** This is the clever one. The Kubernetes provider needs a cluster address and a way to log in, and those come from the EKS cluster that the AWS provider just built:

```hcl
provider "kubernetes" {
  host                   = module.eks.cluster_endpoint
  cluster_ca_certificate = base64decode(module.eks.cluster_certificate_authority_data)

  exec {
    api_version = "client.authentication.k8s.io/v1beta1"
    command     = "aws"
    args        = ["eks", "get-token", "--cluster-name", module.eks.cluster_name]
  }
}
```

Instead of storing a token, it runs `aws eks get-token` each time it needs one. No long-lived Kubernetes credentials anywhere.

## A catch worth knowing early

Configuring a provider from a resource in the *same* configuration works, but it's fragile. On the very first apply, the cluster doesn't exist yet, so the Kubernetes provider has nothing to connect to. If the cluster ever has to be replaced, Terraform can get confused about which provider settings to use. HashiCorp's own Kubernetes provider docs recommend keeping the cluster and the workloads in separate configurations and applying them in two stages.

My plan for the next version of this project: one folder for the cluster, one for the workloads, with the second reading the first's outputs.

## Two more provider tricks worth knowing

**Default tags.** Instead of adding `tags = local.resource_tags` to every AWS resource, the AWS provider can do it for you:

```hcl
provider "aws" {
  region = var.aws_region
  default_tags {
    tags = local.resource_tags
  }
}
```

For anyone working in a regulated environment like banking, this is how you make sure no resource ever ships without an owner and cost centre.

**Aliases for more than one region.** One provider block per region, each with a name:

```hcl
provider "aws" {
  alias  = "dr"
  region = "eu-west-1"
}

resource "aws_s3_bucket" "backups_dr" {
  provider = aws.dr
  bucket   = "dr-backups-${random_id.bucket_suffix.hex}"
}
```

That's the start of a disaster-recovery copy in another region, from the same codebase.

## Official, partner and community providers

The Registry sorts providers into three tiers:

- **Official:** owned and maintained by HashiCorp. `aws`, `kubernetes`, `random`, `tls` and `time` are all official.
- **Partner:** written by a company for its own platform, for example Cloudflare or Datadog.
- **Community:** published by individuals and open-source groups. Often excellent, but check how active the project is before you rely on it.

Whatever the tier, the provider's page on the Registry is the source of truth for its arguments. Providers change quickly, and blog posts (this one included) go out of date.

## Try it without a cloud bill

I've added a small example to the repo on a separate branch, `examples/providers-101`. It uses the `random`, `local` and `time` providers, so it runs on your laptop with no AWS account:

```bash
cd examples/providers-101
terraform init
terraform providers
terraform apply
cat hello.txt
terraform destroy
```

Open `.terraform.lock.hcl` after `init`, then try changing a version constraint and running `init` again to see the lock file push back.

## The takeaway

- Terraform Core plans; **providers talk to the platforms**.
- **Declare** providers in `required_providers`, **configure** them in `provider` blocks.
- **Pin versions** with `~>`, and **commit the lock file**.
- **Check `terraform providers`** after adding a module: you might be pulling in more than you think.
- **Never hardcode credentials** in a provider block.

Next in the series: state, and why mine lives in an S3 bucket with a DynamoDB lock table.

### Sources

- HashiCorp: [Providers](https://developer.hashicorp.com/terraform/language/providers)
- [Terraform Registry: browse providers](https://registry.terraform.io/browse/providers)
- Deepak Behera: [What is a Terraform Provider?](https://medium.com/@deepak-/what-is-a-terraform-provider-513097c99946)
- My code: [kiche-allan/terraform-infra](https://github.com/kiche-allan/terraform-infra)
