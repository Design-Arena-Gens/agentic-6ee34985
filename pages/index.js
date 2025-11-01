import { useState } from 'react'
import Head from 'next/head'

export default function Home() {
  const [activePhase, setActivePhase] = useState(null)
  const [completedSteps, setCompletedSteps] = useState(new Set())

  const migrationPhases = [
    {
      id: 'assess',
      title: '1. Assessment & Planning',
      icon: '📋',
      steps: [
        {
          id: 'assess-1',
          title: 'Inventory Current Infrastructure',
          description: 'Document all applications, databases, servers, and dependencies',
          details: [
            'Create comprehensive asset inventory',
            'Map application dependencies',
            'Document data flows and integrations',
            'Identify legacy systems and technical debt'
          ]
        },
        {
          id: 'assess-2',
          title: 'Evaluate Migration Strategies',
          description: 'Choose between 6 Rs: Rehost, Replatform, Repurchase, Refactor, Retire, Retain',
          details: [
            'Rehost (Lift & Shift): Move as-is to EC2',
            'Replatform: Minor optimizations (e.g., RDS instead of self-managed DB)',
            'Repurchase: Move to SaaS solutions',
            'Refactor: Redesign using cloud-native services',
            'Retire: Decommission unused applications',
            'Retain: Keep on-premises for now'
          ]
        },
        {
          id: 'assess-3',
          title: 'TCO Analysis & Cost Estimation',
          description: 'Calculate total cost of ownership and AWS pricing',
          details: [
            'Use AWS Pricing Calculator',
            'Factor in Reserved Instances and Savings Plans',
            'Consider data transfer costs',
            'Account for training and migration costs'
          ]
        },
        {
          id: 'assess-4',
          title: 'Create Migration Roadmap',
          description: 'Prioritize workloads and establish timeline',
          details: [
            'Start with low-risk, high-value applications',
            'Define success criteria and KPIs',
            'Establish wave-based migration approach',
            'Set realistic timelines with contingencies'
          ]
        }
      ]
    },
    {
      id: 'prepare',
      title: '2. Prepare & Setup',
      icon: '🔧',
      steps: [
        {
          id: 'prepare-1',
          title: 'Setup AWS Account Structure',
          description: 'Configure AWS Organizations and account hierarchy',
          details: [
            'Create AWS Organization with master account',
            'Setup separate accounts for dev, staging, production',
            'Configure Service Control Policies (SCPs)',
            'Enable AWS CloudTrail and Config'
          ]
        },
        {
          id: 'prepare-2',
          title: 'Design Network Architecture',
          description: 'Setup VPC, subnets, and connectivity',
          details: [
            'Create VPC with public/private subnets',
            'Configure route tables and NACLs',
            'Setup VPN or Direct Connect for hybrid connectivity',
            'Plan IP addressing to avoid conflicts',
            'Configure security groups'
          ]
        },
        {
          id: 'prepare-3',
          title: 'Implement Security & Compliance',
          description: 'Establish security baseline and governance',
          details: [
            'Enable AWS IAM with MFA and least privilege',
            'Configure AWS GuardDuty for threat detection',
            'Setup AWS Security Hub for compliance monitoring',
            'Implement encryption at rest and in transit',
            'Configure AWS KMS for key management'
          ]
        },
        {
          id: 'prepare-4',
          title: 'Setup Landing Zone',
          description: 'Use AWS Control Tower or Landing Zone Accelerator',
          details: [
            'Deploy multi-account environment',
            'Configure centralized logging',
            'Setup cross-account roles',
            'Implement automated account provisioning'
          ]
        }
      ]
    },
    {
      id: 'migrate',
      title: '3. Migration Execution',
      icon: '🚀',
      steps: [
        {
          id: 'migrate-1',
          title: 'Data Migration',
          description: 'Transfer data using AWS migration services',
          details: [
            'Use AWS Database Migration Service (DMS) for databases',
            'AWS DataSync for file servers and NAS',
            'AWS Snowball/Snowmobile for large datasets',
            'AWS Transfer Family for SFTP/FTPS workflows',
            'Validate data integrity post-migration'
          ]
        },
        {
          id: 'migrate-2',
          title: 'Application Migration',
          description: 'Migrate applications based on chosen strategy',
          details: [
            'Use AWS Application Migration Service (MGN) for lift-and-shift',
            'Containerize applications with ECS or EKS',
            'Refactor to serverless with Lambda',
            'Configure auto-scaling and load balancing',
            'Setup RDS, Aurora, or DynamoDB for databases'
          ]
        },
        {
          id: 'migrate-3',
          title: 'Testing & Validation',
          description: 'Comprehensive testing of migrated workloads',
          details: [
            'Functional testing of all features',
            'Performance and load testing',
            'Security and penetration testing',
            'Disaster recovery testing',
            'User acceptance testing (UAT)'
          ]
        },
        {
          id: 'migrate-4',
          title: 'Cutover Planning',
          description: 'Plan and execute production cutover',
          details: [
            'Define cutover runbook with rollback plan',
            'Schedule maintenance window',
            'Implement DNS changes or traffic routing',
            'Monitor application health during cutover',
            'Communicate with stakeholders'
          ]
        }
      ]
    },
    {
      id: 'optimize',
      title: '4. Optimize & Operate',
      icon: '⚡',
      steps: [
        {
          id: 'optimize-1',
          title: 'Cost Optimization',
          description: 'Reduce costs and improve efficiency',
          details: [
            'Right-size instances using AWS Compute Optimizer',
            'Purchase Reserved Instances or Savings Plans',
            'Implement auto-scaling policies',
            'Use S3 lifecycle policies for storage tiering',
            'Delete unused resources and snapshots'
          ]
        },
        {
          id: 'optimize-2',
          title: 'Performance Tuning',
          description: 'Optimize application performance',
          details: [
            'Implement CloudFront CDN for content delivery',
            'Use ElastiCache for caching',
            'Optimize database queries and indexes',
            'Configure CloudWatch monitoring and alarms',
            'Implement AWS X-Ray for distributed tracing'
          ]
        },
        {
          id: 'optimize-3',
          title: 'Operational Excellence',
          description: 'Establish cloud operations practices',
          details: [
            'Implement Infrastructure as Code (CloudFormation/Terraform)',
            'Setup CI/CD pipelines with CodePipeline',
            'Establish runbooks and automation',
            'Configure backup and disaster recovery',
            'Train team on AWS services and best practices'
          ]
        },
        {
          id: 'optimize-4',
          title: 'Continuous Improvement',
          description: 'Ongoing optimization and innovation',
          details: [
            'Regular AWS Well-Architected Reviews',
            'Stay updated on new AWS services',
            'Iterate on architecture based on metrics',
            'Implement FinOps practices for cost governance',
            'Foster cloud-native development culture'
          ]
        }
      ]
    }
  ]

  const tools = [
    { name: 'AWS Migration Hub', use: 'Track migration progress', icon: '📊' },
    { name: 'AWS Application Discovery Service', use: 'Discover on-premises resources', icon: '🔍' },
    { name: 'AWS Application Migration Service', use: 'Lift-and-shift migrations', icon: '📦' },
    { name: 'AWS Database Migration Service', use: 'Database migrations', icon: '🗄️' },
    { name: 'AWS DataSync', use: 'Data transfer and sync', icon: '🔄' },
    { name: 'AWS Snow Family', use: 'Large-scale data transfer', icon: '❄️' },
    { name: 'AWS Control Tower', use: 'Multi-account setup', icon: '🎛️' },
    { name: 'CloudEndure', use: 'Disaster recovery & migration', icon: '🛡️' }
  ]

  const toggleStep = (stepId) => {
    setCompletedSteps(prev => {
      const newSet = new Set(prev)
      if (newSet.has(stepId)) {
        newSet.delete(stepId)
      } else {
        newSet.add(stepId)
      }
      return newSet
    })
  }

  const getProgress = () => {
    const totalSteps = migrationPhases.reduce((sum, phase) => sum + phase.steps.length, 0)
    return Math.round((completedSteps.size / totalSteps) * 100)
  }

  return (
    <>
      <Head>
        <title>AWS Migration Guide - Complete Step-by-Step Process</title>
        <meta name="description" content="Comprehensive guide for migrating to AWS with detailed steps, best practices, and tools" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        <header className="header">
          <h1>☁️ AWS Migration Guide</h1>
          <p className="subtitle">Complete step-by-step process for successful cloud migration</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${getProgress()}%` }}></div>
            <span className="progress-text">{getProgress()}% Complete</span>
          </div>
        </header>

        <div className="content">
          <section className="phases">
            {migrationPhases.map(phase => (
              <div key={phase.id} className="phase-card">
                <div
                  className="phase-header"
                  onClick={() => setActivePhase(activePhase === phase.id ? null : phase.id)}
                >
                  <span className="phase-icon">{phase.icon}</span>
                  <h2>{phase.title}</h2>
                  <span className="toggle-icon">{activePhase === phase.id ? '▼' : '▶'}</span>
                </div>

                {activePhase === phase.id && (
                  <div className="phase-content">
                    {phase.steps.map(step => (
                      <div key={step.id} className="step-card">
                        <div className="step-header">
                          <input
                            type="checkbox"
                            checked={completedSteps.has(step.id)}
                            onChange={() => toggleStep(step.id)}
                            className="checkbox"
                          />
                          <div className="step-info">
                            <h3>{step.title}</h3>
                            <p className="step-description">{step.description}</p>
                          </div>
                        </div>
                        <ul className="step-details">
                          {step.details.map((detail, idx) => (
                            <li key={idx}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>

          <aside className="sidebar">
            <div className="tools-section">
              <h3>🛠️ Key AWS Migration Tools</h3>
              <div className="tools-grid">
                {tools.map(tool => (
                  <div key={tool.name} className="tool-card">
                    <span className="tool-icon">{tool.icon}</span>
                    <div>
                      <h4>{tool.name}</h4>
                      <p>{tool.use}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="tips-section">
              <h3>💡 Best Practices</h3>
              <ul className="tips-list">
                <li>Start small with pilot migrations</li>
                <li>Automate everything possible</li>
                <li>Test disaster recovery early</li>
                <li>Monitor costs from day one</li>
                <li>Train your team continuously</li>
                <li>Document architectural decisions</li>
                <li>Implement security from the start</li>
                <li>Use AWS Well-Architected Framework</li>
              </ul>
            </div>
          </aside>
        </div>

        <footer className="footer">
          <p>Built for AWS migration planning | Track your progress as you go</p>
        </footer>
      </div>
    </>
  )
}
