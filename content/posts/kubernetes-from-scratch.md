---
title: "Learning Kubernetes from scratch in three months"
dek: "The plan, the first cluster, and the mistakes worth writing down."
section: tech
date: 2026-10-01
series: kubernetes-from-zero
part: 1
topics: [Build log, Kubernetes]
cover: tech-cables
---

Three months, one cluster, and every mistake written down. This is the plan.

## The plan

**Month one** is the basics, by hand: pods, deployments and services on a three-node cluster I build myself with kubeadm on cheap VPS instances. No managed Kubernetes, no shortcuts.

**Month two** is the hard parts: networking, storage and what happens when a node dies at 2am. I'll break things on purpose and write down how I fixed them.

**Month three** is how real teams run it: Helm, GitOps with Argo CD, and monitoring with Prometheus and Grafana. The goal is to move one of my own apps onto the cluster and keep it there.

## The rules

One post per milestone, mistakes included. If I copy a command I don't understand, it goes in the [fail log](/fail-log).
