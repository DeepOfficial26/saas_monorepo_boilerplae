terraform {
  required_version = ">= 1.6.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

resource "aws_route53_health_check" "api_use1" {
  fqdn              = "api.use1.example.com"
  port              = 443
  type              = "HTTPS"
  resource_path     = "/healthz"
  request_interval  = 30
  failure_threshold = 3
}

resource "aws_rds_global_cluster" "platform_global" {
  global_cluster_identifier = "saas-platform-global"
  engine                    = "aurora-postgresql"
  engine_version            = "15.4"
  storage_encrypted         = true
}

resource "aws_wafv2_web_acl" "edge_waf" {
  name  = "saas-edge-waf"
  scope = "CLOUDFRONT"

  default_action {
    allow {}
  }

  visibility_config {
    cloudwatch_metrics_enabled = true
    metric_name                = "saas-edge-waf"
    sampled_requests_enabled   = true
  }
}

# This file is intentionally minimal and intended as a starter.
# Add VPC, EKS, API Gateway, and per-region modules for production use.
