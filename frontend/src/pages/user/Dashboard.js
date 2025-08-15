import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import CartContext from '../../context/CartContext';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  Chip,
  Rating,
  CircularProgress,
  Alert,
  styled,
  alpha,
  useTheme
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Add as AddIcon,
  ShoppingCart as CartIcon,
  Star as StarIcon
} from '@mui/icons-material';

// Styled components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.3s ease',
  borderRadius: theme.shape.borderRadius * 2,
  overflow: 'hidden',
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 32px rgba(0, 0, 0, 0.12)',
  },
}));

const CardImageWrapper = styled(CardMedia)(({ theme }) => ({
  height: 200,
  position: 'relative',
  overflow: 'hidden',
  '& img': {
    transition: 'transform 0.5s ease',
  },
  '&:hover img': {
    transform: 'scale(1.05)',
  },
}));

const CategoryChip = styled(Chip)(({ theme, category }) => {
  let backgroundColor, textColor;
  
  switch(category) {
    case 'veg':
      backgroundColor = alpha(theme.palette.success.main, 0.1);
      textColor = theme.palette.success.dark;
      break;
    case 'non-veg':
      backgroundColor = alpha(theme.palette.error.main, 0.1);
      textColor = theme.palette.error.dark;
      break;
    default:
      backgroundColor = alpha(theme.palette.primary.main, 0.1);
      textColor = theme.palette.primary.dark;
  }
  
  return {
    backgroundColor,
    color: textColor,
    fontWeight: 'bold',
    fontSize: '0.75rem',
    height: 24,
  };
}));

const PriceTag = styled(Typography)(({ theme }) => ({
  fontWeight: 'bold',
  fontSize: '1.25rem',
  color: theme.palette.text.primary,
}));

const AddToCartButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.shape.borderRadius * 1.5,
  fontWeight: 'bold',
  textTransform: 'none',
  boxShadow: 'none',
  '&:hover': {
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  },
}));

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.shape.borderRadius * 2,
    transition: 'all 0.3s ease',
    '&:hover': {
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.05)',
    },
    '&.Mui-focused': {
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    },
  },
}));

const FilterSelect = styled(Select)(({ theme }) => ({
  borderRadius: theme.shape.borderRadius * 2,
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: alpha(theme.palette.primary.main, 0.2),
  },
}));

const PageHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: theme.spacing(2),
  },
}));

const FilterSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
  },
}));

const Dashboard = () => {
  const theme = useTheme();
  const { addToCart } = useContext(CartContext);
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        setLoading(true);
        const res = await axios.get('/api/pizzas');
        setPizzas(res.data);
        
        // Extract unique categories
        const uniqueCategories = [
          ...new Set(res.data.map((pizza) => pizza.category)),
        ];
        setCategories(uniqueCategories);
      } catch (err) {
        setError('Failed to fetch pizzas. Please try again later.');
        console.error('Error fetching pizzas:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPizzas();
  }, []);

  const handleAddToCart = (pizza) => {
    const cartItem = {
      pizza: pizza,
      quantity: 1,
      price: pizza.price,
      isCustom: false,
    };

    addToCart(cartItem);
    toast.success(`${pizza.name} added to cart!`);
  };

  const filteredPizzas = pizzas.filter((pizza) => {
    const matchesSearch = pizza.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pizza.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = category === 'all' || pizza.category === category;
    
    return matchesSearch && matchesCategory && pizza.isAvailable;
  });

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress size={60} thickness={4} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 4 }}>{error}</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="lg">
        <PageHeader>
          <Typography variant="h4" component="h1" fontWeight="bold" color="text.primary">
            Pizza Menu
          </Typography>
          <Button
            variant="contained"
            color="primary"
            component={Link}
            to="/customize-pizza"
            startIcon={<AddIcon />}
            sx={{ 
              borderRadius: 2,
              py: 1,
              px: 3,
              textTransform: 'none',
              fontWeight: 'bold',
              fontSize: '1rem'
            }}
          >
            Customize Your Own Pizza
          </Button>
        </PageHeader>

        <FilterSection>
          <SearchField
            fullWidth
            placeholder="Search pizzas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
            variant="outlined"
            size="medium"
          />

          <FormControl sx={{ minWidth: 200 }}>
            <FilterSelect
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              displayEmpty
              startAdornment={
                <InputAdornment position="start">
                  <FilterIcon color="action" />
                </InputAdornment>
              }
            >
              <MenuItem value="all">All Categories</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </MenuItem>
              ))}
            </FilterSelect>
          </FormControl>
        </FilterSection>

        {filteredPizzas.length === 0 ? (
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              No pizzas found matching your criteria.
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {filteredPizzas.map((pizza) => (
              <Grid item key={pizza._id} xs={12} sm={6} md={4}>
                <StyledCard>
                  <CardImageWrapper>
                    <img 
                      src={pizza.image} 
                      alt={pizza.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </CardImageWrapper>
                  <CardContent sx={{ flexGrow: 1, pb: 0 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="h6" component="h3" fontWeight="bold">
                        {pizza.name}
                      </Typography>
                      <CategoryChip 
                        label={pizza.category.charAt(0).toUpperCase() + pizza.category.slice(1)} 
                        size="small" 
                        category={pizza.category}
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {pizza.description}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      {pizza.averageRating ? (
                        <>
                          <Rating 
                            value={pizza.averageRating} 
                            readOnly 
                            precision={0.5} 
                            size="small"
                            icon={<StarIcon fontSize="inherit" />}
                          />
                          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                            ({pizza.ratings.length})
                          </Typography>
                        </>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          No ratings yet
                        </Typography>
                      )}
                    </Box>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'space-between', p: 2, pt: 0 }}>
                    <PriceTag>₹{pizza.price.toFixed(2)}</PriceTag>
                    <AddToCartButton
                      variant="contained"
                      color="primary"
                      size="medium"
                      startIcon={<CartIcon />}
                      onClick={() => handleAddToCart(pizza)}
                    >
                      Add to Cart
                    </AddToCartButton>
                  </CardActions>
                </StyledCard>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default Dashboard;