// DevOps Tools Data by Category
const devopsTools = {
    cloud: [
        {
            id: 1,
            name: "AWS",
            logo: "https://www.svgrepo.com/show/376356/aws.svg",
                        type: "Cloud Platform",
            description: "Amazon Web Services offers reliable, scalable, and inexpensive cloud computing services.",
        },
        {
            id: 2,
            name: "Azure",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
            type: "Cloud Platform",
            description: "Microsoft's cloud computing platform for building, testing, deploying, and managing applications.",
        },
        {
            id: 3,
            name: "Google Cloud",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
            type: "Cloud Platform",
            description: "Google's suite of cloud computing services that runs on the same infrastructure as Google's consumer products.",
        },
        {
            id: 4,
            name: "DigitalOcean",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/digitalocean/digitalocean-original.svg",
            type: "Cloud Platform",
            description: "Cloud infrastructure provider designed for developers, startups, and small to medium-sized businesses.",
        },
        {
            id: 5,
            name: "Oracle Cloud",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
            type: "Cloud Platform",
            description: "Oracle's cloud computing services including servers, storage, network, applications and services.",
        },
        {
            id: 6,
            name: "IBM Cloud",
            logo: "https://www.svgrepo.com/show/303377/ibm-logo.svg",
            type: "Cloud Platform",
            description: "IBM's cloud computing platform that offers both platform as a service and infrastructure as a service.",
        }
    ],
    container: [
        {
            id: 7,
            name: "Docker",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
            type: "Container Platform",
            description: "Platform for developing, shipping, and running applications in containers.",
        },
        {
            id: 8,
            name: "Kubernetes",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
            type: "Container Orchestration",
            description: "Open-source system for automating deployment, scaling, and management of containerized applications.",
        },
        {
            id: 9,
            name: "Podman",
            logo: "https://www.vectorlogo.zone/logos/podmanio/podmanio-icon.svg",
            type: "Container Engine",
            description: "Daemonless container engine for developing, managing, and running OCI Containers.",
        },
        {
            id: 10,
            name: "OpenShift",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redhat/redhat-original.svg",
            type: "Container Platform",
            description: "Enterprise Kubernetes platform for developing and running containerized applications.",
        },
        {
            id: 11,
            name: "Containerd",
            logo: "https://containerd.io/img/logos/icon/black/containerd-icon-black.png",
            type: "Container Runtime",
            description: "Industry-standard container runtime with an emphasis on simplicity, robustness and portability.",
        },
        {
            id: 12,
            name: "Rancher",
            logo: "https://www.svgrepo.com/show/354256/rancher-icon.svg",
            type: "Kubernetes Management",
            description: "Complete software stack for teams adopting containers, addressing the operational and security challenges.",
        }
    ],
    "ci-cd": [
        {
            id: 13,
            name: "Jenkins",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg",
            type: "CI/CD Server",
            description: "Open-source automation server for building, testing, and deploying software.",
        },
        {
            id: 14,
            name: "GitLab CI",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg",
            type: "CI/CD Platform",
            description: "Continuous integration tool part of GitLab that runs pipelines for building and testing code.",
        },
        {
            id: 15,
            name: "GitHub Actions",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
            type: "CI/CD Platform",
            description: "Automate, customize, and execute software development workflows right in your GitHub repository.",
        },
        {
            id: 16,
            name: "CircleCI",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/circleci/circleci-plain.svg",
            type: "CI/CD Platform",
            description: "Continuous integration and delivery platform that helps software teams release quality code faster.",
        },
        {
            id: 17,
            name: "Travis CI",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/travis/travis-plain.svg",
            type: "CI/CD Platform",
            description: "Hosted continuous integration service used to build and test software projects hosted on GitHub.",
        },
        {
            id: 18,
            name: "Argo CD",
            logo: "https://icon.icepanel.io/Technology/svg/Argo-CD.svg",
            type: "GitOps Tool",
            description: "Declarative, GitOps continuous delivery tool for Kubernetes enabling automated deployment to target environments.",
        }
    ],
    iac: [
        {
            id: 19,
            name: "Terraform",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
            type: "Infrastructure as Code",
            description: "Infrastructure as code tool for building, changing, and versioning infrastructure safely and efficiently.",
        },
        {
            id: 20,
            name: "CloudFormation",
            logo: "https://icon.icepanel.io/AWS/svg/Management-Governance/CloudFormation.svg",
            type: "Infrastructure as Code",
            description: "AWS service that helps you model and set up your Amazon Web Services resources.",
        },
        {
            id: 21,
            name: "Pulumi",
            logo: "https://www.tech-logo.com/static/images/icons/pulumi/pulumi.svg",
            type: "Infrastructure as Code",
            description: "Modern infrastructure as code platform that allows you to use familiar programming languages.",
        },
        {
            id: 22,
            name: "Crossplane",
            logo: "https://raw.githubusercontent.com/crossplane/artwork/ea00e915bc5d2be45ea775fb2bccce772bcba041/logo/icon.svg",
            type: "Cloud Native IaC",
            description: "Open source Kubernetes add-on that enables platform teams to assemble infrastructure from multiple vendors.",
        },
        {
            id: 23,
            name: "CDK",
            logo: "https://icon.icepanel.io/AWS/svg/Developer-Tools/Cloud-Development-Kit.svg",
            type: "AWS Cloud Development Kit",
            description: "AWS Cloud Development Kit defines cloud infrastructure in code and provisions it through AWS CloudFormation.",
        },
        {
            id: 24,
            name: "Bicep",
            logo: "https://ms-azuretools.gallerycdn.vsassets.io/extensions/ms-azuretools/vscode-bicep/0.40.2/1769213973721/Microsoft.VisualStudio.Services.Icons.Default",
            type: "Azure IaC",
            description: "Domain-specific language (DSL) that uses declarative syntax to deploy Azure resources.",
        }
    ],
    monitoring: [
        {
            id: 25,
            name: "Prometheus",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg",
            type: "Monitoring & Alerting",
            description: "Open-source monitoring and alerting toolkit designed for reliability and scalability.",
        },
        {
            id: 26,
            name: "Grafana",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg",
            type: "Observability Platform",
            description: "Open-source platform for monitoring and observability, allowing you to query, visualize, and alert on metrics.",
        },
        {
            id: 27,
            name: "ELK Stack",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/elasticsearch/elasticsearch-original.svg",
            type: "Logging & Analytics",
            description: "Elasticsearch, Logstash, and Kibana stack for searching, analyzing, and visualizing log data.",
        },
        {
            id: 28,
            name: "Datadog",
            logo: "https://cdn.worldvectorlogo.com/logos/datadog.svg",
            type: "Monitoring & Analytics",
            description: "SaaS-based monitoring and analytics platform for cloud-scale applications.",
        },
        {
            id: 29,
            name: "New Relic",
            logo: "https://cdn.worldvectorlogo.com/logos/new-relic.svg",
            type: "Observability Platform",
            description: "Cloud-based observability platform that helps engineers build better software.",
        },
        {
            id: 30,
            name: "Splunk",
            logo: "https://cdn.worldvectorlogo.com/logos/splunk.svg",
            type: "Data Platform",
            description: "Platform for searching, monitoring, and analyzing machine-generated data via a web-style interface.",
        }
    ],
    config: [
        {
            id: 31,
            name: "Ansible",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original.svg",
            type: "Configuration Management",
            description: "Open-source automation tool for configuration management, application deployment, and task automation.",
        },
        {
            id: 32,
            name: "Chef",
            logo: "https://chef-software.gallerycdn.vsassets.io/extensions/chef-software/vsts-chef-tasks/1.6.29/1606590211412/Microsoft.VisualStudio.Services.Icons.Default",
            type: "Configuration Management",
            description: "Configuration management tool that treats infrastructure as code to automate how infrastructure is deployed and managed.",
        },
        {
            id: 33,
            name: "Puppet",
            logo: "https://www.svgrepo.com/show/354230/puppet-icon.svg",
            type: "Configuration Management",
            description: "Configuration management tool that automates the management of infrastructure throughout its lifecycle.",
        },
        {
            id: 34,
            name: "SaltStack",
            logo: "https://cdn.worldvectorlogo.com/logos/saltstack.svg",
            type: "Configuration Management",
            description: "Python-based configuration management and remote execution tool built to handle scale and speed.",
        },
        {
            id: 35,
            name: "Consul",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/consul/consul-original.svg",
            type: "Service Networking",
            description: "Service networking solution to connect and secure services across any runtime platform and public or private cloud.",
        },
        {
            id: 36,
            name: "Vault",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vault/vault-original.svg",
            type: "Secrets Management",
            description: "Tool for securely accessing secrets such as API keys, passwords, or certificates.",
        }
    ]
};

// Tool Details Data
const toolDetails = {
    1: `
        <p>Amazon Web Services (AWS) is a comprehensive, evolving cloud computing platform provided by Amazon that includes a mixture of infrastructure as a service (IaaS), platform as a service (PaaS), and packaged software as a service (SaaS) offerings.</p>
        
        <h3>Key Services</h3>
        <ul>
            <li><strong>Compute:</strong> EC2, Lambda, ECS, EKS</li>
            <li><strong>Storage:</strong> S3, EBS, Glacier</li>
            <li><strong>Database:</strong> RDS, DynamoDB, Redshift</li>
            <li><strong>Networking:</strong> VPC, Route 53, CloudFront</li>
            <li><strong>Security:</strong> IAM, KMS, Shield</li>
        </ul>
        
        <p>AWS has the largest market share in cloud services and offers over 200 fully-featured services from data centers globally.</p>
    `,
    2: `
        <p>Microsoft Azure is a cloud computing service created by Microsoft for building, testing, deploying, and managing applications and services through Microsoft-managed data centers.</p>
        
        <h3>Key Services</h3>
        <ul>
            <li><strong>Compute:</strong> Virtual Machines, App Services, Azure Functions</li>
            <li><strong>AI & ML:</strong> Azure Machine Learning, Cognitive Services</li>
            <li><strong>Databases:</strong> SQL Database, Cosmos DB, Database for PostgreSQL</li>
            <li><strong>Integration:</strong> Excellent integration with Microsoft products</li>
            <li><strong>Hybrid Cloud:</strong> Strong hybrid cloud capabilities with Azure Arc</li>
        </ul>
        
        <p>Azure is particularly popular among enterprises already using Microsoft technologies and offers strong hybrid cloud capabilities.</p>
    `,
    3: `
        <p>Google Cloud Platform (GCP) is a suite of cloud computing services that runs on the same infrastructure that Google uses internally for its end-user products.</p>
        
        <h3>Key Services</h3>
        <ul>
            <li><strong>Compute:</strong> Compute Engine, App Engine, Cloud Functions</li>
            <li><strong>Big Data:</strong> BigQuery, Dataflow, Pub/Sub</li>
            <li><strong>AI/ML:</strong> Vertex AI, TensorFlow Enterprise, Vision AI</li>
            <li><strong>Kubernetes:</strong> Google Kubernetes Engine (GKE)</li>
            <li><strong>Networking:</strong> Global fiber network with low latency</li>
        </ul>
        
        <p>GCP is known for its data analytics, machine learning, and Kubernetes offerings, leveraging Google's expertise in these areas.</p>
    `,
    4: `
        <p>DigitalOcean is a cloud infrastructure provider targeting developers, startups, and SMBs. It's known for its simplicity, predictable pricing, and strong community support.</p>
        
        <h3>Key Services</h3>
        <ul>
            <li><strong>Droplets:</strong> Scalable virtual machines</li>
            <li><strong>Kubernetes:</strong> Managed Kubernetes service</li>
            <li><strong>Managed Databases:</strong> PostgreSQL, MySQL, Redis</li>
            <li><strong>App Platform:</strong> Platform as a Service offering</li>
            <li><strong>Spaces:</strong> Object storage compatible with S3</li>
        </ul>
        
        <p>DigitalOcean is popular among developers and small teams for its straightforward pricing, excellent documentation, and developer-friendly approach.</p>
    `,
    5: `
        <p>Oracle Cloud Infrastructure (OCI) is a cloud computing service offered by Oracle Corporation providing servers, storage, network, applications and services.</p>
        
        <h3>Key Services</h3>
        <ul>
            <li><strong>Autonomous Database:</strong> Self-driving, self-securing database</li>
            <li><strong>Exadata Cloud Service:</strong> High-performance database platform</li>
            <li><strong>Oracle Applications:</strong> SaaS applications for ERP, HCM, SCM</li>
            <li><strong>Compute:</strong> High-performance compute instances</li>
            <li><strong>OCI VMware Solution:</strong> VMware environments on OCI</li>
        </ul>
        
        <p>Oracle Cloud is particularly strong in database services and enterprise applications, with a focus on existing Oracle customers migrating to the cloud.</p>
    `,
    6: `
        <p>IBM Cloud is a suite of cloud computing services from IBM that offers both platform as a service (PaaS) and infrastructure as a service (IaaS).</p>
        
        <h3>Key Services</h3>
        <ul>
            <li><strong>Watson:</strong> AI and machine learning services</li>
            <li><strong>Blockchain:</strong> Enterprise blockchain platform</li>
            <li><strong>Quantum Computing:</strong> IBM Quantum experience</li>
            <li><strong>Red Hat OpenShift:</strong> Managed Kubernetes service</li>
            <li><strong>Cloud Paks:</strong> Containerized software for enterprises</li>
        </ul>
        
        <p>IBM Cloud is known for its enterprise focus, AI capabilities through Watson, and strong hybrid cloud offerings.</p>
    `,
    7: `
        <p>Docker is a set of platform-as-a-service products that use OS-level virtualization to deliver software in packages called containers.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Containerization:</strong> Package applications with dependencies</li>
            <li><strong>Portability:</strong> Run anywhere consistently</li>
            <li><strong>Lightweight:</strong> Less overhead than virtual machines</li>
            <li><strong>Docker Hub:</strong> Repository for container images</li>
            <li><strong>Docker Compose:</strong> Multi-container application management</li>
        </ul>
        
        <p>Docker revolutionized software development by making containerization accessible and popularizing microservices.</p>
    `,
    8: `
        <p>Kubernetes (K8s) is an open-source container orchestration platform that automates the deployment, scaling, and management of containerized applications.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Automated Rollouts:</strong> Controlled deployment of changes</li>
            <li><strong>Self-Healing:</strong> Restarts failed containers, replaces nodes</li>
            <li><strong>Service Discovery:</strong> Automatic exposure of services</li>
            <li><strong>Horizontal Scaling:</strong> Scale applications up/down easily</li>
            <li><strong>Storage Orchestration:</strong> Mount storage systems automatically</li>
        </ul>
        
        <p>Kubernetes has become the de facto standard for container orchestration, with support from all major cloud providers.</p>
    `,
    9: `
        <p>Podman is a daemonless container engine for developing, managing, and running OCI Containers on your Linux System. It provides a Docker-compatible command line interface.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Daemonless:</strong> No background process required</li>
            <li><strong>Rootless Containers:</strong> Run containers without root privileges</li>
            <li><strong>Pod Support:</strong> Native pod concept for grouping containers</li>
            <li><strong>Docker Compatibility:</strong> Can use Docker images and commands</li>
            <li><strong>Systemd Integration:</strong> Manage containers as systemd services</li>
        </ul>
        
        <p>Podman is gaining popularity as a secure, daemonless alternative to Docker, especially in enterprise environments.</p>
    `,
    10: `
        <p>Red Hat OpenShift is an enterprise-ready Kubernetes container platform with full-stack automated operations to manage hybrid cloud and multicloud deployments.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Enterprise Kubernetes:</strong> Enhanced security and compliance</li>
            <li><strong>Developer Experience:</strong> Built-in CI/CD, source-to-image</li>
            <li><strong>Operator Framework:</strong> Kubernetes-native applications</li>
            <li><strong>Multi-cluster Management:</strong> Manage clusters across environments</li>
            <li><strong>Service Mesh:</strong> Istio-based service mesh included</li>
        </ul>
        
        <p>OpenShift extends Kubernetes with developer and operational tools that accelerate application development and simplify deployment.</p>
    `,
    11: `
        <p>Containerd is an industry-standard container runtime with an emphasis on simplicity, robustness and portability. It is available as a daemon for Linux and Windows.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>OCI Compliant:</strong> Implements OCI runtime specification</li>
            <li><strong>Core Runtime:</strong> Used by Docker and Kubernetes</li>
            <li><strong>Image Management:</strong> Pull, push, and manage images</li>
            <li><strong>Container Execution:</strong> Create, start, stop containers</li>
            <li><strong>Storage Management:</strong> Manage container filesystems</li>
        </ul>
        
        <p>Containerd is the core container runtime used by Docker and Kubernetes, providing fundamental functionality for container execution.</p>
    `,
    12: `
        <p>Rancher is a complete software stack for teams adopting containers. It addresses the operational and security challenges of managing multiple Kubernetes clusters.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Centralized Management:</strong> Manage multiple Kubernetes clusters</li>
            <li><strong>Cluster Provisioning:</strong> Deploy Kubernetes anywhere</li>
            <li><strong>Policy Enforcement:</strong> Consistent security policies</li>
            <li><strong>App Catalog:</strong> Deploy applications easily</li>
            <li><strong>Monitoring & Logging:</strong> Built-in observability tools</li>
        </ul>
        
        <p>Rancher simplifies Kubernetes management, making it easier for organizations to run Kubernetes everywhere.</p>
    `,
    13: `
        <p>Jenkins is an open-source automation server that enables developers to build, test, and deploy their software. It provides hundreds of plugins to support building, deploying and automating any project.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Extensible:</strong> 1,800+ plugins for integration</li>
            <li><strong>Pipeline as Code:</strong> Define pipelines in Jenkinsfile</li>
            <li><strong>Distributed Builds:</strong> Scale across multiple machines</li>
            <li><strong>Easy Installation:</strong> Simple setup via native packages</li>
            <li><strong>Community Support:</strong> Large, active community</li>
        </ul>
        
        <p>Jenkins is the most widely adopted open-source automation server, known for its flexibility and extensive plugin ecosystem.</p>
    `,
    14: `
        <p>GitLab CI/CD is a tool built into GitLab for software development through continuous methodologies like continuous integration, delivery, and deployment.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Integrated:</strong> Built into GitLab platform</li>
            <li><strong>Auto DevOps:</strong> Automatic CI/CD configuration</li>
            <li><strong>Container Registry:</strong> Built-in Docker registry</li>
            <li><strong>Security Scanning:</strong> SAST, DAST, dependency scanning</li>
            <li><strong>Kubernetes Integration:</strong> Native Kubernetes deployment</li>
        </ul>
        
        <p>GitLab CI/CD offers a complete DevOps platform in a single application, from planning and source code management to CI/CD and monitoring.</p>
    `,
    15: `
        <p>GitHub Actions makes it easy to automate all your software workflows, now with world-class CI/CD. Build, test, and deploy your code right from GitHub.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Native Integration:</strong> Directly integrated with GitHub</li>
            <li><strong>Workflow Automation:</strong> Automate any development workflow</li>
            <li><strong>Marketplace:</strong> Pre-built actions for common tasks</li>
            <li><strong>Matrix Builds:</strong> Test across multiple OS/language versions</li>
            <li><strong>Container Actions:</strong> Package actions as Docker containers</li>
        </ul>
        
        <p>GitHub Actions brings powerful automation directly into the GitHub platform, making CI/CD accessible for all GitHub repositories.</p>
    `,
    16: `
        <p>CircleCI is a continuous integration and delivery platform that helps software teams rapidly release code with confidence by automating the build, test, and deployment process.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Fast Execution:</strong> Parallel testing and efficient caching</li>
            <li><strong>Orbs:</strong> Reusable configuration packages</li>
            <li><strong>Docker Support:</strong> First-class Docker support</li>
            <li><strong>SSH Debugging:</strong> SSH into builds for debugging</li>
            <li><strong>Resource Classes:</strong> Choose machine size for jobs</li>
        </ul>
        
        <p>CircleCI is known for its speed, scalability, and ease of use, with strong support for Docker and modern development workflows.</p>
    `,
    17: `
        <p>Travis CI is a hosted continuous integration service used to build and test software projects hosted on GitHub and Bitbucket. It's free for open-source projects.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>GitHub Integration:</strong> Deep integration with GitHub</li>
            <li><strong>Multi-language Support:</strong> Supports many programming languages</li>
            <li><strong>Build Matrix:</strong> Test across multiple configurations</li>
            <li><strong>Deployment Automation:</strong> Deploy to various platforms</li>
            <li><strong>Caching:</strong> Cache dependencies for faster builds</li>
        </ul>
        
        <p>Travis CI was one of the first CI services to integrate deeply with GitHub and remains popular for open-source projects.</p>
    `,
    18: `
        <p>Argo CD is a declarative, GitOps continuous delivery tool for Kubernetes. It follows the GitOps pattern of using Git repositories as the source of truth for defining the desired application state.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>GitOps:</strong> Git as single source of truth</li>
            <li><strong>Automated Sync:</strong> Automatic deployment when Git changes</li>
            <li><strong>Rollback:</strong> Easy rollback to any previous state</li>
            <li><strong>Multi-cluster Management:</strong> Manage multiple clusters</li>
            <li><strong>Web UI:</strong> Graphical interface for visualization</li>
        </ul>
        
        <p>Argo CD is a popular GitOps tool that brings Git workflows to Kubernetes deployments, ensuring environments match what's defined in Git repositories.</p>
    `,
    19: `
        <p>Terraform is an open-source infrastructure as code software tool created by HashiCorp. It enables users to define and provision data center infrastructure using a declarative configuration language.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Declarative Syntax:</strong> Define what infrastructure you want</li>
            <li><strong>Execution Plans:</strong> Preview changes before applying</li>
            <li><strong>Resource Graph:</strong> Understand dependencies between resources</li>
            <li><strong>Change Automation:</strong> Apply complex changes safely</li>
            <li><strong>Provider Ecosystem:</strong> 1,000+ providers for various services</li>
        </ul>
        
        <p>Terraform has become the standard for infrastructure as code, with support for all major cloud providers and many other services.</p>
    `,
    20: `
        <p>AWS CloudFormation is a service that helps you model and set up your Amazon Web Services resources so you can spend less time managing those resources and more time focusing on your applications.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>AWS Native:</strong> Deep integration with AWS services</li>
            <li><strong>Declarative Templates:</strong> JSON or YAML templates</li>
            <li><strong>Change Sets:</strong> Preview changes before execution</li>
            <li><strong>Stack Management:</strong> Manage related resources as a stack</li>
            <li><strong>Drift Detection:</strong> Detect configuration drift</li>
        </ul>
        
        <p>CloudFormation is the native infrastructure as code solution for AWS, offering deep integration with all AWS services and features.</p>
    `,
    21: `
        <p>Pulumi is a modern infrastructure as code platform that allows you to use familiar programming languages to define and deploy cloud infrastructure.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Real Languages:</strong> Use Python, JavaScript, Go, C#, etc.</li>
            <li><strong>State Management:</strong> Managed service for state storage</li>
            <li><strong>Policy as Code:</strong> Define policies in code</li>
            <li><strong>Component Model:</strong> Create reusable infrastructure components</li>
            <li><strong>Multi-cloud:</strong> Consistent workflow across clouds</li>
        </ul>
        
        <p>Pulumi brings software engineering practices to infrastructure as code, allowing developers to use their preferred programming languages and tools.</p>
    `,
    22: `
        <p>Crossplane is an open source Kubernetes add-on that enables platform teams to assemble infrastructure from multiple vendors, and expose higher level self-service APIs for application teams to consume.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Kubernetes Native:</strong> Uses Kubernetes API and controllers</li>
            <li><strong>Composition:</strong> Combine resources into higher abstractions</li>
            <li><strong>Provider Model:</strong> Extensible provider system</li>
            <li><strong>GitOps Ready:</strong> Works with GitOps tools like Argo CD</li>
            <li><strong>Policy Engine:</strong> OPA-based policy enforcement</li>
        </ul>
        
        <p>Crossplane extends Kubernetes to manage cloud infrastructure and services, bringing the Kubernetes declarative API model to infrastructure management.</p>
    `,
    23: `
        <p>The AWS Cloud Development Kit (AWS CDK) is an open-source software development framework to define cloud infrastructure in code and provision it through AWS CloudFormation.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Familiar Languages:</strong> TypeScript, Python, Java, C#, Go</li>
            <li><strong>High-level Constructs:</strong> Pre-built cloud components</li>
            <li><strong>AWS Integration:</strong> Full access to all AWS services</li>
            <li><strong>CloudFormation Output:</strong> Generates CloudFormation templates</li>
            <li><strong>Shareable Constructs:</strong> Create and share reusable components</li>
        </ul>
        
        <p>AWS CDK allows developers to define AWS infrastructure using familiar programming languages, providing higher-level abstractions over CloudFormation.</p>
    `,
    24: `
        <p>Bicep is a domain-specific language (DSL) that uses declarative syntax to deploy Azure resources. It provides a cleaner syntax and better support for modularity and code re-use than ARM templates.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Simple Syntax:</strong> Cleaner alternative to ARM JSON</li>
            <li><strong>Transpiler:</strong> Compiles to ARM JSON templates</li>
            <li><strong>Modularity:</strong> Reusable modules and components</li>
            <li><strong>Type Safety:</strong> Strong typing and validation</li>
            <li><strong>Tooling Support:</strong> VS Code extension with IntelliSense</li>
        </ul>
        
        <p>Bicep is Microsoft's recommended way to author infrastructure as code for Azure, offering a more developer-friendly experience than raw ARM templates.</p>
    `,
    25: `
        <p>Prometheus is an open-source systems monitoring and alerting toolkit originally built at SoundCloud. It has become the de facto standard for monitoring cloud-native applications.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Time Series Data:</strong> Multi-dimensional data model</li>
            <li><strong>PromQL:</strong> Powerful query language for time series data</li>
            <li><strong>Pull Model:</strong> Scrapes metrics from HTTP endpoints</li>
            <li><strong>Alerting:</strong> Flexible alerting based on PromQL expressions</li>
            <li><strong>Service Discovery:</strong> Dynamic discovery of monitoring targets</li>
        </ul>
        
        <p>Prometheus is a graduated CNCF project and the most popular monitoring solution for Kubernetes and cloud-native environments.</p>
    `,
    26: `
        <p>Grafana is a multi-platform open-source analytics and interactive visualization web application. It provides charts, graphs, and alerts for the web when connected to supported data sources.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Data Source Support:</strong> 50+ data sources including Prometheus</li>
            <li><strong>Dashboards:</strong> Create, explore, and share dashboards</li>
            <li><strong>Alerting:</strong> Define alert rules with notifications</li>
            <li><strong>Plugins:</strong> Extensible plugin architecture</li>
            <li><strong>Templating:</strong> Dynamic, reusable dashboards</li>
        </ul>
        
        <p>Grafana is the most popular visualization tool for monitoring data, often used together with Prometheus to create comprehensive monitoring dashboards.</p>
    `,
    27: `
        <p>The ELK Stack is a collection of three open-source products: Elasticsearch, Logstash, and Kibana. Elasticsearch is a search and analytics engine, Logstash is a server‑side data processing pipeline, and Kibana lets users visualize data with charts and graphs.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Centralized Logging:</strong> Aggregate logs from multiple sources</li>
            <li><strong>Full-text Search:</strong> Powerful search capabilities</li>
            <li><strong>Real-time Analytics:</strong> Analyze log data in real time</li>
            <li><strong>Data Visualization:</strong> Create dashboards with Kibana</li>
            <li><strong>Scalability:</strong> Scale horizontally to handle large volumes</li>
        </ul>
        
        <p>The ELK Stack is the most popular solution for log management and analysis, providing powerful search, analysis, and visualization capabilities.</p>
    `,
    28: `
        <p>Datadog is a monitoring and analytics platform for cloud-scale applications, providing monitoring of servers, databases, tools, and services through a SaaS-based data analytics platform.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Full-stack Observability:</strong> Infrastructure, APM, logs, user experience</li>
            <li><strong>500+ Integrations:</strong> Pre-built integrations with technologies</li>
            <li><strong>Real-time Dashboards:</strong> Customizable dashboards</li>
            <li><strong>Alerting:</strong> Intelligent, customizable alerts</li>
            <li><strong>Collaboration:</strong> Team collaboration features</li>
        </ul>
        
        <p>Datadog provides comprehensive observability across infrastructure, applications, and logs in a single platform, with enterprise-grade features and support.</p>
    `,
    29: `
        <p>New Relic is a cloud-based observability platform that helps engineers build better software by providing insights into the performance of their applications and infrastructure.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>APM:</strong> Application performance monitoring</li>
            <li><strong>Infrastructure Monitoring:</strong> Server, container, and cloud monitoring</li>
            <li><strong>Browser Monitoring:</strong> Real user monitoring (RUM)</li>
            <li><strong>Synthetic Monitoring:</strong> Proactive monitoring from global locations</li>
            <li><strong>Alerting:</strong> AI-powered anomaly detection</li>
        </ul>
        
        <p>New Relic provides a comprehensive observability platform with strong application performance monitoring (APM) capabilities and AI-powered insights.</p>
    `,
    30: `
        <p>Splunk is a platform for searching, monitoring, and analyzing machine-generated data via a web-style interface. It captures, indexes, and correlates real-time data in a searchable repository.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Data Ingestion:</strong> Collect data from any source</li>
            <li><strong>Search Processing Language:</strong> Powerful SPL for data analysis</li>
            <li><strong>Machine Learning:</strong> AI/ML capabilities for anomaly detection</li>
            <li><strong>Security:</strong> SIEM and security analytics</li>
            <li><strong>IT Operations:</strong> ITOA and infrastructure monitoring</li>
        </ul>
        
        <p>Splunk is a powerful platform for analyzing machine data, with particular strength in security information and event management (SIEM) and IT operations analytics.</p>
    `,
    31: `
        <p>Ansible is an open-source automation platform used for IT tasks such as configuration management, application deployment, intra-service orchestration, and provisioning.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Agentless:</strong> Uses SSH, no agents required</li>
            <li><strong>YAML Syntax:</strong> Human-readable playbooks</li>
            <li><strong>Idempotent:</strong> Safe to run multiple times</li>
            <li><strong>Modules:</strong> Extensive library of modules</li>
            <li><strong>Ansible Galaxy:</strong> Repository of reusable roles</li>
        </ul>
        
        <p>Ansible is known for its simplicity and ease of use, with a gentle learning curve compared to other configuration management tools.</p>
    `,
    32: `
        <p>Chef is a powerful automation platform that transforms infrastructure into code. It automates how infrastructure is configured, deployed, and managed across network.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Ruby DSL:</strong> Infrastructure as code in Ruby</li>
            <li><strong>Cookbooks:</strong> Reusable configuration packages</li>
            <li><strong>Test Kitchen:</strong> Integration testing for infrastructure</li>
            <li><strong>Compliance:</strong> Security and compliance automation</li>
            <li><strong>Supermarket:</strong> Community cookbook repository</li>
        </ul>
        
        <p>Chef provides a powerful, programmable approach to infrastructure automation with strong testing and compliance capabilities.</p>
    `,
    33: `
        <p>Puppet is a configuration management tool that automates the management of infrastructure throughout its lifecycle, from provisioning and configuration to patch management and compliance.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Declarative Language:</strong> Describe desired state of systems</li>
            <li><strong>Model-driven:</strong> Resource abstraction layer</li>
            <li><strong>Puppet Forge:</strong> Module repository</li>
            <li><strong>Reporting:</strong> Detailed reporting on configuration state</li>
            <li><strong>Enterprise Features:</strong> GUI, RBAC, node management</li>
        </ul>
        
        <p>Puppet is one of the most mature configuration management tools, with strong enterprise features and a declarative approach to infrastructure management.</p>
    `,
    34: `
        <p>SaltStack (now part of VMware) is a Python-based configuration management and remote execution tool built to handle scale and speed for modern data centers and cloud environments.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>High Speed:</strong> Built for speed at scale</li>
            <li><strong>Event-driven:</strong> React to events in infrastructure</li>
            <li><strong>Python-based:</strong> Extensible with Python</li>
            <li><strong>Salt Formulas:</strong> Reusable configuration templates</li>
            <li><strong>Grains System:</strong> System information collection</li>
        </ul>
        
        <p>SaltStack is known for its speed and scalability, with an event-driven architecture that enables reactive infrastructure management.</p>
    `,
    35: `
        <p>Consul is a service networking solution that enables teams to manage secure network connectivity between services and across multi-cloud environments and runtimes.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Service Discovery:</strong> Automatically discover services</li>
            <li><strong>Health Checking:</strong> Monitor service health</li>
            <li><strong>Service Segmentation:</strong> Secure service-to-service communication</li>
            <li><strong>Multi-datacenter:</strong> Native support for multiple datacenters</li>
            <li><strong>KV Store:</strong> Key-value store for configuration</li>
        </ul>
        
        <p>Consul provides service discovery, configuration, and segmentation functionality, making it easier to connect and secure services in dynamic environments.</p>
    `,
    36: `
        <p>HashiCorp Vault is a tool for securely accessing secrets. A secret is anything that you want to tightly control access to, such as API keys, passwords, or certificates.</p>
        
        <h3>Key Features</h3>
        <ul>
            <li><strong>Secrets Management:</strong> Centralized secrets management</li>
            <li><strong>Encryption as a Service:</strong> Encrypt/decrypt data without storing it</li>
            <li><strong>Dynamic Secrets:</strong> Generate secrets on-demand</li>
            <li><strong>Lease Management:</strong> Automatic secret revocation</li>
            <li><strong>Audit Logging:</strong> Detailed audit trails</li>
        </ul>
        
        <p>Vault provides a centralized system for managing secrets and protecting sensitive data with fine-grained access control and detailed audit logging.</p>
    `
};