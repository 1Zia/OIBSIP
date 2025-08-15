import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Grid, 
  Typography, 
  IconButton, 
  List, 
  ListItem, 
  ListItemText, 
  Divider,
  useTheme,
  styled
} from '@mui/material';
import { 
  Facebook as FacebookIcon, 
  Twitter as TwitterIcon, 
  Instagram as InstagramIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationIcon,
  LocalPizza as LocalPizzaIcon
} from '@mui/icons-material';

// Styled components
const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  paddingTop: theme.spacing(6),
  paddingBottom: theme.spacing(3),
  boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.05)',
  position: 'relative',
  zIndex: 1,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  }
}));

const SocialButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.secondary,
  transition: 'all 0.3s',
  '&:hover': {
    color: theme.palette.primary.main,
    transform: 'translateY(-3px)',
  },
}));

const FooterLink = styled(Link)(({ theme }) => ({
  color: theme.palette.text.secondary,
  textDecoration: 'none',
  transition: 'color 0.2s',
  display: 'inline-flex',
  alignItems: 'center',
  '&:hover': {
    color: theme.palette.primary.main,
  },
}));

const ContactItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  marginBottom: theme.spacing(2),
  '& svg': {
    marginRight: theme.spacing(1),
    color: theme.palette.primary.main,
  }
}));

const LogoText = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  marginBottom: theme.spacing(2),
  '& svg': {
    fontSize: '2rem',
    color: theme.palette.primary.main,
  }
}));

const Footer = () => {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();
  
  return (
    <FooterContainer component="footer">
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* About Section */}
          <Grid item xs={12} sm={6} md={4}>
            <LogoText variant="h6" gutterBottom>
              <LocalPizzaIcon /> Pizza Delivery
            </LogoText>
            <Typography variant="body2" color="textSecondary" paragraph>
              Delicious pizzas delivered to your doorstep. Customize your own pizza or choose from our wide variety of options.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <SocialButton 
                aria-label="facebook" 
                component="a" 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <FacebookIcon />
              </SocialButton>
              <SocialButton 
                aria-label="twitter" 
                component="a" 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <TwitterIcon />
              </SocialButton>
              <SocialButton 
                aria-label="instagram" 
                component="a" 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <InstagramIcon />
              </SocialButton>
            </Box>
          </Grid>

          {/* Quick Links Section */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" gutterBottom>
              Quick Links
            </Typography>
            <List disablePadding>
              <ListItem disableGutters dense>
                <ListItemText>
                  <FooterLink to="/">Home</FooterLink>
                </ListItemText>
              </ListItem>
              <ListItem disableGutters dense>
                <ListItemText>
                  <FooterLink to="/dashboard">Menu</FooterLink>
                </ListItemText>
              </ListItem>
              <ListItem disableGutters dense>
                <ListItemText>
                  <FooterLink to="/customize-pizza">Customize Pizza</FooterLink>
                </ListItemText>
              </ListItem>
              <ListItem disableGutters dense>
                <ListItemText>
                  <FooterLink to="/about">About Us</FooterLink>
                </ListItemText>
              </ListItem>
              <ListItem disableGutters dense>
                <ListItemText>
                  <FooterLink to="/contact">Contact</FooterLink>
                </ListItemText>
              </ListItem>
            </List>
          </Grid>

          {/* Contact Info Section */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" gutterBottom>
              Contact Us
            </Typography>
            <ContactItem>
              <LocationIcon fontSize="small" />
              <Typography variant="body2" color="textSecondary">
                123 Pizza Street, Food City
              </Typography>
            </ContactItem>
            <ContactItem>
              <PhoneIcon fontSize="small" />
              <Typography variant="body2" color="textSecondary">
                +1 234 567 8900
              </Typography>
            </ContactItem>
            <ContactItem>
              <EmailIcon fontSize="small" />
              <Typography variant="body2" color="textSecondary">
                info@pizzadelivery.com
              </Typography>
            </ContactItem>
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 3 }} />
        
        <Typography variant="body2" color="textSecondary" align="center">
          &copy; {currentYear} Pizza Delivery. All Rights Reserved.
        </Typography>
      </Container>
    </FooterContainer>
  );
};

export default Footer;