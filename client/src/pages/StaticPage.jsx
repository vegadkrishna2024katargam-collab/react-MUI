import { Accordion, AccordionDetails, AccordionSummary, Card, CardContent, Grid, Stack, TextField, Typography } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import PageShell from '../components/PageShell.jsx';
import GradientButton from '../components/GradientButton.jsx';

export default function StaticPage({ title, type }) {
  if (type === 'contact') {
    return <PageShell maxWidth="md"><Card><CardContent sx={{ p: 4 }}><Typography variant="h3" mb={3}>Contact</Typography><Stack gap={2}><TextField label="Name" /><TextField label="Email" /><TextField label="Message" multiline rows={5} /><GradientButton>Send Message</GradientButton></Stack></CardContent></Card></PageShell>;
  }
  if (type === 'faq') {
    return <PageShell maxWidth="md"><Typography variant="h3" mb={3}>FAQ</Typography>{['How do payments work?', 'Can I track orders?', 'Do you support returns?'].map((q) => <Accordion key={q}><AccordionSummary expandIcon={<ExpandMore />}><Typography>{q}</Typography></AccordionSummary><AccordionDetails><Typography color="text.secondary">NovaCart includes secure checkout, order tracking, and configurable support policies.</Typography></AccordionDetails></Accordion>)}</PageShell>;
  }
  return (
    <PageShell>
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}><Typography variant="h3" mb={2}>{title}</Typography><Typography color="text.secondary" fontSize={18}>NovaCart is a premium full stack commerce experience with a modern dark UI, secure API structure, role-based dashboards, and responsive customer workflows.</Typography></Grid>
        <Grid item xs={12} md={5}><Card><CardContent><Typography variant="h5">Platform Promise</Typography><Typography color="text.secondary" mt={2}>Clean architecture, reusable components, protected routes, REST APIs, and a polished dashboard-style interface.</Typography></CardContent></Card></Grid>
      </Grid>
    </PageShell>
  );
}
