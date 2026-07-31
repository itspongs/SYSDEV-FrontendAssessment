import github from '@/src/assets/logos/github.png'
import slack from '@/src/assets/logos/slack.png'
import gitlab from '@/src/assets/logos/gitlab.png'
import figma from '@/src/assets/logos/figma.png'
import intercom from '@/src/assets/logos/intercom.png'
import googleSheets from '@/src/assets/logos/google-sheets.png'

export const integrations = [
    { 
        name: "GitHub",
        description: "Connect GitHub to automate PR workflows, review code in Linear, sync issues and understand your codebase with Linear Agent",
        logo: github,
        href: "https://linear.app/integrations/github"
    },
    { 
        name: "Slack",
        description: "Create issues from Slack messages and sync threads",
        logo: slack,
        href: "https://linear.app/integrations/slack"
    },
    { 
        name: "GitLab",
        description: "Automate your Merge Request workflow",
        logo: gitlab,
        href: "https://linear.app/integrations/gitlab"
    },
    { 
        name: "Figma",
        description: "Create and link issues directly from Figma",
        logo: figma,
        href: "integrations/figma"
    },
    { 
        name: "Intercom",
        description: "Keep a tight feedback loop with customers and streamline bug reports",
        logo: intercom,
        href: "https://linear.app/integrations/intercom"
    },
    { 
        name: "Google Sheets",
        description: "Build custom dashboards and analytics from issue and project data",
        logo: googleSheets,
        href: "https://linear.app/integrations/google-sheets"
    },
    
]