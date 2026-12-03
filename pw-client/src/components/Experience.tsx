import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { useTheme } from './MuiThemeProvider';

type Role = {
  title: string;
  company: string;
  start: string;
  end: string;
  highlights: string[];
};

const roles: Role[] = [
  {
    title: 'Software Engineer',
    company: 'Mercor',
    start: 'Feb 2026',
    end: 'Present',
    highlights: [
      'Diagnosed and fixed failures across unfamiliar repositories, many written in Go, by orchestrating frontier coding agents, reviewing each patch for correctness, regressions, failure handling, and test coverage.',
      'Fixed retry handling in a Go gRPC client, correcting how the service recovered from failed and timed-out calls.',
      'Built 10-round agentic evaluation chains on full-stack apps with ground-truth patches, 120 Playwright E2E checks, and mutation tests, packaged reproducibly in offline Docker.',
      'Wrote Python solutions and pytest test suites for APEX software engineering benchmarks across 25 repositories to train AI coding models, earning a 99%+ quality rating in review.',
      'Evaluated code and image RL systems with LLM-as-judge scoring for correctness, edge cases, and regressions.'
    ]
  },
  {
    title: 'DevOps Engineer Intern II',
    company: 'ResMed',
    start: 'May 2024',
    end: 'Aug 2024',
    highlights: [
      'Brought 25+ production Windows servers back online during the global CrowdStrike SEV-1 outage and helped automate recovery for the remaining server fleet, reducing downtime.',
      'Built a self-service Kubernetes training platform on AKS with a supporting API, RBAC, Azure DevOps CI/CD pipelines, and documentation, streamlining onboarding and cluster deployments for a 12-person team.',
      'Triaged production incidents across multi-cloud AWS and Azure infrastructure using metrics and logs in Azure Monitor and Kusto (KQL), improving service reliability.'
    ]
  },
  {
    title: 'Data Analyst',
    company: 'Texas Tech IMSE',
    start: 'Oct 2023',
    end: 'Jan 2025',
    highlights: [
      'Built and maintained 15+ Power BI dashboards for IMSE and the College of Engineering, triaging report requests from non-technical staff and sending regular status updates.',
      'Designed and standardized data pipelines in Python, Pandas, SQL, and DAX with data validation checks, turning ad hoc reporting into repeatable workflows.'
    ]
  },
  {
    title: 'DevOps Engineer Intern',
    company: 'ResMed',
    start: 'Jun 2023',
    end: 'Sep 2023',
    highlights: [
      'Automated provisioning, configuration, and patching of HIPAA-compliant Skilled Nursing Facility servers with Terraform and Ansible, making server deployments consistent and repeatable as infrastructure as code.',
      'Built YAML CI/CD pipelines in Azure DevOps to test, version, and roll out Terraform infrastructure changes.',
      'Placed 2nd in a company-sponsored cybersecurity Hackathon (CyberRange).'
    ]
  },
  {
    title: 'Undergraduate Research Assistant',
    company: 'Texas Tech Applied Vision Laboratory',
    start: 'Aug 2022',
    end: 'Jan 2023',
    highlights: [
      'Built Python ML pipelines to collect, segment, and preprocess 100+ hours of video for real-time computer vision evaluation.',
      'Contributed to development and evaluation of Mask R-CNN models in PyTorch on real-world video data.'
    ]
  },
  {
    title: 'Calculus II Tutor',
    company: 'Texas Tech TLPDC',
    start: 'Aug 2022',
    end: 'Jan 2023',
    highlights: [
      'Tutored students in Calculus II, helping them understand complex mathematical concepts and improve academic performance.'
    ]
  }
];

export default function Experience() {
  const { isDarkMode } = useTheme();
  const textColor = isDarkMode ? '#ffffff' : '#202124';
  const secondaryTextColor = isDarkMode ? '#e0e0e0' : '#5f6368';
  const backgroundColor = isDarkMode ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.9)';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, textAlign: 'left' }}>
      {roles.map((role) => (
        <Paper key={`${role.title}-${role.start}`} sx={{ backgroundColor, borderRadius: 2, padding: { xs: 2, sm: 3 } }}>
          <Box sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'baseline' },
            gap: { xs: 0.5, sm: 2 }
          }}>
            <Box>
              <Typography component="h2" sx={{ color: textColor, fontWeight: 'bold', fontSize: { xs: '1.05rem', sm: '1.2rem' } }}>
                {role.title}
              </Typography>
              <Typography sx={{ color: textColor, fontSize: { xs: '0.95rem', sm: '1rem' } }}>
                {role.company}
              </Typography>
            </Box>
            <Typography sx={{ color: secondaryTextColor, fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
              {role.start} &ndash; {role.end}
            </Typography>
          </Box>
          <Box component="ul" sx={{
            color: secondaryTextColor,
            fontSize: { xs: '0.9rem', sm: '0.95rem' },
            lineHeight: 1.6,
            paddingLeft: 3,
            marginTop: 1.5,
            marginBottom: 0,
            '& li': { marginBottom: 0.75 }
          }}>
            {role.highlights.map((item, index) => <li key={index}>{item}</li>)}
          </Box>
        </Paper>
      ))}
    </Box>
  );
}
