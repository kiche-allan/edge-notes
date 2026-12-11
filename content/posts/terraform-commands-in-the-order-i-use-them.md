---
title: "Terraform commands, in the order I actually use them"
dek: "From init to destroy: every command I reach for, explained with my own project and the CI pipeline that runs it."
section: tech
date: 2026-12-11
topics: [Infrastructure]
cover: tech-code
---

Most Terraform tutorials list commands alphabetically. That's not how you use them. You use them in a loop: set up, check, preview, change, inspect, and occasionally repair.

This post walks through that loop with the real code from my 30-day Terraform challenge, [terraform-infra](https://github.com/kiche-allan/terraform-infra). It has S3 buckets, a web cluster module, an EKS cluster and some Kubernetes workloads, plus a GitHub Actions pipeline that runs these same commands on every pull request.

If you're new, read [What is a Terraform provider?](/notes/what-is-a-terraform-provider) first. Half of what `init` does is about providers.

## The everyday loop

```bash
terraform init       # set up the folder
terraform fmt        # tidy the code
terraform validate   # catch mistakes
terraform plan       # preview
terraform apply      # make it so
```

My pipeline runs exactly this, in this order. Let's take them one at a time.

## 1. `terraform init`: set up the working folder

`init` is always first, and you run it again whenever you add a provider, a module or change the backend. It does three jobs:

1. **Downloads providers** into `.terraform/` and records exact versions in `.terraform.lock.hcl`.
2. **Downloads modules**, like the community EKS module my project uses.
3. **Connects to the backend**, where state lives. Mine is an S3 bucket with a DynamoDB table for locking:

```hcl
backend "s3" {
  bucket         = "my-terraform-mastery-state-prod"
  key            = "mastery/project/terraform.tfstate"
  region         = "us-west-2"
  encrypt        = true
  dynamodb_table = "terraform-lock"
}
```

Useful variations:

| Command | When |
|---|---|
| `terraform init -upgrade` | You want newer provider versions within your constraints |
| `terraform init -reconfigure` | You changed the backend and want to start fresh |
| `terraform init -migrate-state` | You're moving state from one backend to another |
| `terraform init -backend=false` | You only want to validate, with no cloud credentials |

`init` is safe to run as often as you like. It never touches your infrastructure.

## 2. `terraform fmt`: make it tidy

```bash
terraform fmt              # fixes formatting in this folder
terraform fmt -recursive   # and every folder below, including modules/
terraform fmt -check       # changes nothing, fails if anything is untidy
```

My pipeline's very first step is `terraform fmt -check`. If I push badly indented code, the build fails before anything else runs. It sounds fussy, but it keeps pull requests about real changes, not whitespace.

==Run `terraform fmt -recursive` before every commit. Your reviewers will thank you.==

## 3. `terraform validate`: catch mistakes early

`validate` checks that your code makes sense: typos in resource names, missing required arguments, wrong types, references to things that don't exist. It doesn't talk to AWS, so it's fast and free.

```bash
terraform validate
# Success! The configuration is valid.
```

It needs `init` first, because it has to know what each provider's resources look like.

## 4. `terraform plan`: preview before you touch anything

This is the most important command. `plan` compares three things: your code, your state file and what actually exists in the cloud. Then it tells you what it would do:

```text
Plan: 6 to add, 0 to change, 0 to destroy.
```

Read the symbols carefully:

- `+` create
- `~` update in place
- `-` destroy
- `-/+` destroy and recreate, the one to watch

That last one matters. In my project, the S3 bucket names include a random suffix. If that suffix ever changed, Terraform would plan to **destroy and recreate every bucket**, data included. `plan` is where you catch that.

Options I use:

```bash
terraform plan -out=tfplan                  # save the plan to apply later, exactly
terraform plan -var="environment=staging"   # override a variable for this run
terraform plan -destroy                     # preview what destroy would remove
terraform plan -refresh-only                # just check for drift: did someone change things by hand?
```

In my pipeline, `plan` runs on every pull request, so the reviewer sees exactly what will change before anything is merged.

## 5. `terraform apply`: make it so

```bash
terraform apply
```

It shows the plan again and waits for you to type `yes`. Two safer patterns:

```bash
terraform plan -out=tfplan
terraform apply tfplan     # applies exactly what you reviewed, no surprises
```

And in CI, after review:

```bash
terraform apply -auto-approve
```

My pipeline only runs `apply -auto-approve` on a push to `main`, after the pull request's plan has been reviewed. Never use `-auto-approve` on your laptop out of impatience. That's how bad days start.

## 6. `terraform output`: get values back out

My project defines outputs for the web server's IP and the bucket ARNs:

```bash
terraform output                          # everything
terraform output instance_public_ip       # one value
terraform output -raw instance_public_ip  # no quotes, perfect for scripts
terraform output -json created_buckets    # machine-readable
```

`-raw` is handy for scripting: `curl http://$(terraform output -raw instance_public_ip)`.

## 7. Looking inside state

State is Terraform's memory of what it built. These commands let you read it without opening the JSON by hand.

```bash
terraform state list
```

On my project this prints things like:

```text
random_id.bucket_suffix
aws_s3_bucket.app_storage["assets"]
aws_s3_bucket.app_storage["backups"]
aws_s3_bucket.app_storage["reports"]
module.web_cluster.aws_security_group.web_sg
module.eks.aws_eks_cluster.this[0]
```

Notice the `["assets"]` keys. They come from `for_each` over my `bucket_names` variable.

```bash
terraform state show 'aws_s3_bucket.app_storage["assets"]'   # every attribute of one resource
terraform show                                                # the whole state, readable
```

Use single quotes around addresses with brackets, or your shell will try to interpret them.

## 8. Fixing things: the repair kit

You won't need these every day, but when you do, you'll be glad you know them.

**Rename without destroying.** If you rename a resource in code, Terraform thinks the old one should be destroyed and a new one created. Tell it they're the same thing:

```bash
terraform state mv aws_s3_bucket.app_storage aws_s3_bucket.storage
```

Or, better, use a `moved` block in code so the change is reviewed like everything else:

```hcl
moved {
  from = aws_s3_bucket.app_storage
  to   = aws_s3_bucket.storage
}
```

**Stop managing something without deleting it:**

```bash
terraform state rm 'aws_s3_bucket.app_storage["reports"]'
```

The bucket stays in AWS; Terraform just forgets it.

**Bring in something created by hand.** Since Terraform 1.5 you can do it in code:

```hcl
import {
  to = aws_s3_bucket.legacy
  id = "dev-legacy-reports"
}
```

Then `terraform plan -generate-config-out=generated.tf` writes the resource block for you.

**Force a rebuild of one resource:**

```bash
terraform apply -replace='module.web_cluster.aws_instance.web'
```

This replaces the old `terraform taint`. Be careful with `-replace` on `random_id.bucket_suffix`: new suffix, new bucket names, old buckets destroyed.

**Release a stuck lock.** If a run crashes halfway, the DynamoDB lock can stay behind and every later run fails with "Error acquiring the state lock". The error shows a lock ID:

```bash
terraform force-unlock <LOCK_ID>
```

Only do this when you're sure nobody else is running Terraform at that moment.

## 9. Handy helpers

```bash
terraform providers   # which providers each module needs
terraform version     # Terraform and provider versions in use
terraform console     # try out expressions live
```

`console` is underrated. Test an expression before you put it in code:

```text
> "${var.environment}-media"
"dev-media"
> [for b in var.bucket_names : upper(b)]
["ASSETS", "BACKUPS", "REPORTS"]
```

`terraform workspace new staging` gives you a separate state for the same code. It's handy for quick experiments, but for real environments I prefer separate folders or separate state keys, so staging and production can never get mixed up.

## 10. `terraform destroy`: clean up

```bash
terraform plan -destroy   # always look first
terraform destroy
```

It removes everything in state. For a learning project, destroy what you're not using. Some resources bill by the hour whether you use them or not, and an EKS cluster plus its nodes is one of them. To remove just one thing, `terraform destroy -target=...` works, but treat `-target` as an emergency tool, not a habit.

## Cheat sheet

| Stage | Command | What it does |
|---|---|---|
| Set up | `terraform init` | Downloads providers and modules, connects the backend |
| Tidy | `terraform fmt -recursive` | Formats all `.tf` files |
| Check | `terraform validate` | Catches mistakes without calling the cloud |
| Preview | `terraform plan -out=tfplan` | Shows and saves what will change |
| Change | `terraform apply tfplan` | Applies exactly the reviewed plan |
| Read | `terraform output -raw name` | Gets a value for scripts |
| Inspect | `terraform state list` / `state show` | Looks inside state |
| Repair | `moved`, `import`, `state rm`, `-replace` | Fixes the gap between code and reality |
| Unstick | `terraform force-unlock ID` | Releases a stale lock |
| Clean up | `terraform destroy` | Removes everything in state |

## The takeaway

The commands matter less than the habit behind them: **format, validate, plan, read the plan, then apply**. Every time. My pipeline enforces that order so I don't have to rely on remembering it at 11pm.

Next in the series: state, and why mine lives in S3 with a DynamoDB lock.

### Sources

- HashiCorp: [Terraform CLI commands](https://developer.hashicorp.com/terraform/cli/commands)
- HashiCorp: [Import blocks](https://developer.hashicorp.com/terraform/language/import)
- My code and pipeline: [kiche-allan/terraform-infra](https://github.com/kiche-allan/terraform-infra)
