import { Box, Paper, Typography } from '@mui/material';

function Dashboard() {
  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f4f6f8',
        padding: 3,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          maxWidth: 900,
          width: '100%',
          padding: 5,
          borderRadius: 4,
        }}
      >
        {/* Heading */}
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            marginBottom: 2,
            textAlign: 'center',
          }}
        >
          Welcome to your friendly Project AI Assistant
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="h6"
          sx={{
            color: 'text.secondary',
            marginBottom: 4,
            textAlign: 'center',
          }}
        >
          Smart solutions to simplify your project management and development workflow.
        </Typography>

        {/* About Section */}
        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
            marginBottom: 2,
          }}
        >
          About This Assistant
        </Typography>

        <Typography
          variant="body1"
          sx={{
            lineHeight: 1.9,
            marginBottom: 3,
            color: 'text.secondary',
          }}
        >
          Project AI Assistant is designed to help developers and teams manage projects,
          organize workflows, automate repetitive tasks, and improve productivity using
          modern AI-powered tools. Whether you are setting up a new MERN application,
          managing APIs, generating reports, or testing project modules, this assistant
          provides a centralized and user-friendly experience.
        </Typography>

        <Typography
          variant="body1"
          sx={{
            lineHeight: 1.9,
            color: 'text.secondary',
          }}
        >
          This dashboard acts as a starting point for your project journey. You can
          integrate intelligent automation, analytics, server monitoring, document
          generation, and collaborative tools in one place. The goal is to make
          development faster, cleaner, and more efficient while keeping the interface
          simple and professional.
        </Typography>
      </Paper>
    </Box>
  );
}

export default Dashboard;
