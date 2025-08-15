import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Grid, 
  Paper, 
  useTheme,
  styled,
  alpha
} from '@mui/material';
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material';
import pizzaHeroImage from '../assets/images/pizza-hero.svg';
import pizzaSliceImage from '../assets/images/pizza-slice.svg';
import deliveryIconImage from '../assets/images/delivery-icon.svg';
import customPizzaImage from '../assets/images/custom-pizza.svg';

// Styled components
const HeroSection = styled(Box)(({ theme }) => ({
  position: 'relative',
  backgroundColor: theme.palette.background.default,
  padding: theme.spacing(12, 0, 8),
  overflow: 'hidden',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(8, 0, 6),
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '30%',
    background: `linear-gradient(180deg, transparent 0%, ${alpha(theme.palette.background.default, 0.8)} 100%)`,
    zIndex: 1,
  },
}));

const HeroContent = styled(Box)(({ theme }) => ({
  position: 'relative',
  zIndex: 2,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  maxWidth: '600px',
}));

const HeroTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 800,
  marginBottom: theme.spacing(2),
  fontSize: '3.5rem',
  lineHeight: 1.2,
  background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  [theme.breakpoints.down('md')]: {
    fontSize: '2.5rem',
  },
}));

const HeroSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.25rem',
  marginBottom: theme.spacing(4),
  color: theme.palette.text.secondary,
  lineHeight: 1.6,
}));

const HeroImageContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  [theme.breakpoints.down('md')]: {
    marginTop: theme.spacing(4),
  },
}));

const HeroImage = styled('img')(({ theme }) => ({
  maxWidth: '100%',
  height: 'auto',
  filter: 'drop-shadow(0px 10px 20px rgba(0, 0, 0, 0.15))',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-10px)',
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  marginBottom: theme.spacing(6),
  textAlign: 'center',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: '-16px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '80px',
    height: '4px',
    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    borderRadius: '2px',
  },
}));

const FeatureCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  borderRadius: theme.shape.borderRadius * 2,
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 32px rgba(0, 0, 0, 0.12)',
  },
}));

const FeatureIcon = styled(Box)(({ theme }) => ({
  width: '80px',
  height: '80px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: theme.spacing(2),
  '& img': {
    width: '100%',
    height: 'auto',
  },
}));

const StepCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  borderRadius: theme.shape.borderRadius * 2,
  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.06)',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '4px',
    height: '100%',
    background: theme.palette.primary.main,
  },
}));

const StepNumber = styled(Box)(({ theme }) => ({
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontWeight: 'bold',
  fontSize: '1.25rem',
  marginBottom: theme.spacing(2),
}));

const CtaSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
  padding: theme.spacing(8, 0),
  color: theme.palette.primary.contrastText,
  textAlign: 'center',
  borderRadius: theme.shape.borderRadius * 2,
  margin: theme.spacing(8, 0),
}));

const Home = () => {
  const theme = useTheme();
  
  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <HeroContent>
                <HeroTitle variant="h1">
                  Delicious Pizza Delivered To Your Door
                </HeroTitle>
                <HeroSubtitle variant="subtitle1">
                  Customize your own pizza or choose from our wide variety of options.
                </HeroSubtitle>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    size="large" 
                    component={Link} 
                    to="/dashboard"
                    endIcon={<ArrowForwardIcon />}
                    sx={{ 
                      px: 4, 
                      py: 1.5, 
                      borderRadius: 2,
                      fontWeight: 'bold',
                      textTransform: 'none',
                      fontSize: '1rem'
                    }}
                  >
                    Order Now
                  </Button>
                  <Button 
                    variant="outlined" 
                    color="primary" 
                    size="large" 
                    component={Link} 
                    to="/customize-pizza"
                    sx={{ 
                      px: 4, 
                      py: 1.5, 
                      borderRadius: 2,
                      fontWeight: 'bold',
                      textTransform: 'none',
                      fontSize: '1rem'
                    }}
                  >
                    Customize Pizza
                  </Button>
                </Box>
              </HeroContent>
            </Grid>
            <Grid item xs={12} md={6}>
              <HeroImageContainer>
                <HeroImage src={pizzaHeroImage} alt="Delicious Pizza" />
              </HeroImageContainer>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* Features Section */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="lg">
          <SectionTitle variant="h2">Why Choose Us?</SectionTitle>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={4}>
              <FeatureCard elevation={0}>
                <FeatureIcon>
                  <img src={customPizzaImage} alt="Custom Pizza" />
                </FeatureIcon>
                <Typography variant="h5" gutterBottom fontWeight="bold">
                  Custom Pizza
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  Create your perfect pizza with our wide range of bases, sauces, cheeses, and toppings.
                </Typography>
              </FeatureCard>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <FeatureCard elevation={0}>
                <FeatureIcon>
                  <img src={pizzaSliceImage} alt="Easy Ordering" />
                </FeatureIcon>
                <Typography variant="h5" gutterBottom fontWeight="bold">
                  Easy Ordering
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  Simple and secure ordering process with Razorpay payment integration.
                </Typography>
              </FeatureCard>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <FeatureCard elevation={0}>
                <FeatureIcon>
                  <img src={deliveryIconImage} alt="Order Tracking" />
                </FeatureIcon>
                <Typography variant="h5" gutterBottom fontWeight="bold">
                  Order Tracking
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  Track your order status in real-time from preparation to delivery.
                </Typography>
              </FeatureCard>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Box sx={{ py: 8, backgroundColor: alpha(theme.palette.primary.main, 0.05) }}>
        <Container maxWidth="lg">
          <SectionTitle variant="h2">How It Works</SectionTitle>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={3}>
              <StepCard elevation={0}>
                <StepNumber>1</StepNumber>
                <Typography variant="h5" gutterBottom fontWeight="bold">
                  Choose Your Pizza
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  Select from our menu or create your custom pizza with your favorite ingredients.
                </Typography>
              </StepCard>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <StepCard elevation={0}>
                <StepNumber>2</StepNumber>
                <Typography variant="h5" gutterBottom fontWeight="bold">
                  Place Your Order
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  Add to cart, provide delivery details, and proceed to checkout.
                </Typography>
              </StepCard>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <StepCard elevation={0}>
                <StepNumber>3</StepNumber>
                <Typography variant="h5" gutterBottom fontWeight="bold">
                  Pay Securely
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  Complete your payment securely through Razorpay.
                </Typography>
              </StepCard>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <StepCard elevation={0}>
                <StepNumber>4</StepNumber>
                <Typography variant="h5" gutterBottom fontWeight="bold">
                  Track & Enjoy
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  Track your order status and enjoy your delicious pizza when it arrives.
                </Typography>
              </StepCard>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Call to Action */}
      <Container maxWidth="lg">
        <CtaSection>
          <Typography variant="h3" gutterBottom fontWeight="bold">
            Ready to Order Your Perfect Pizza?
          </Typography>
          <Typography variant="h6" paragraph sx={{ maxWidth: '600px', mx: 'auto', mb: 4 }}>
            Sign up now and get 10% off on your first order!
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              color="secondary" 
              size="large" 
              component={Link} 
              to="/register"
              sx={{ 
                px: 4, 
                py: 1.5, 
                borderRadius: 2,
                fontWeight: 'bold',
                textTransform: 'none',
                fontSize: '1.1rem',
                boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)'
              }}
            >
              Sign Up Now
            </Button>
            <Button 
              variant="outlined" 
              color="secondary" 
              size="large" 
              component={Link} 
              to="/dashboard"
              sx={{ 
                px: 4, 
                py: 1.5, 
                borderRadius: 2,
                fontWeight: 'bold',
                textTransform: 'none',
                fontSize: '1.1rem',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderColor: 'rgba(255, 255, 255, 0.5)',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  borderColor: 'rgba(255, 255, 255, 0.7)',
                }
              }}
            >
              View Menu
            </Button>
          </Box>
        </CtaSection>
      </Container>
    </Box>
  );
};

export default Home;