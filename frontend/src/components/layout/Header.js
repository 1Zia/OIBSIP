import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import CartContext from '../../context/CartContext';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  IconButton, 
  Badge, 
  Avatar, 
  Menu, 
  MenuItem, 
  Container,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import { 
  ShoppingCart as ShoppingCartIcon, 
  Person as PersonIcon, 
  ExitToApp as ExitToAppIcon, 
  Login as LoginIcon, 
  PersonAdd as PersonAddIcon,
  Dashboard as DashboardIcon,
  LocalPizza as LocalPizzaIcon,
  Receipt as ReceiptIcon,
  Menu as MenuIcon,
  Home as HomeIcon,
  Inventory as InventoryIcon,
  AdminPanelSettings as AdminIcon
} from '@mui/icons-material';

// Styled components
const StyledAppBar = styled(AppBar)(({ theme }) => ({
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
}));

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    fontWeight: 'bold',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: 'ripple 1.2s infinite ease-in-out',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

const BrandLogo = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: '1.5rem',
  background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  '& svg': {
    fontSize: '2rem',
    color: theme.palette.primary.main,
  }
}));

const NavButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(0, 1),
  fontWeight: 600,
  borderRadius: theme.shape.borderRadius,
  textTransform: 'none',
  transition: 'all 0.2s',
  '&:hover': {
    transform: 'translateY(-2px)',
    backgroundColor: alpha(theme.palette.primary.main, 0.08),
  },
}));

const CartButton = styled(IconButton)(({ theme }) => ({
  position: 'relative',
  transition: 'transform 0.2s',
  '&:hover': {
    transform: 'scale(1.1)',
  },
}));

const Header = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const { totalItems } = useContext(CartContext);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // State for user menu
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  
  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate('/');
  };

  return (
    <StyledAppBar position="sticky" elevation={0}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {/* Mobile Menu Button */}
          {isMobile && (
            <IconButton 
              edge="start" 
              color="inherit" 
              aria-label="menu"
              onClick={handleMobileMenuToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          
          {/* Logo */}
          <BrandLogo variant="h6" component={Link} to="/" sx={{ flexGrow: isMobile ? 1 : 0, mr: 4 }}>
            <LocalPizzaIcon /> Pizza Delivery
          </BrandLogo>
          
          {/* Desktop Navigation */}
          {!isMobile && (
            <Box sx={{ flexGrow: 1, display: 'flex' }}>
              <NavButton color="inherit" component={Link} to="/">
                Home
              </NavButton>
              
              {isAuthenticated && (
                <>
                  <NavButton color="inherit" component={Link} to="/dashboard">
                    Menu
                  </NavButton>
                  <NavButton color="inherit" component={Link} to="/customize-pizza">
                    Customize Pizza
                  </NavButton>
                  <NavButton color="inherit" component={Link} to="/orders">
                    My Orders
                  </NavButton>
                </>
              )}
              
              {isAuthenticated && user?.role === 'admin' && (
                <NavButton 
                  color="inherit" 
                  aria-controls="admin-menu"
                  aria-haspopup="true"
                  component={Link} 
                  to="/admin/dashboard"
                >
                  Admin
                </NavButton>
              )}
            </Box>
          )}
          
          {/* User Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {isAuthenticated ? (
              <>
                {/* Cart Button */}
                <CartButton 
                  color="inherit" 
                  component={Link} 
                  to="/cart"
                  aria-label="shopping cart"
                >
                  <StyledBadge badgeContent={totalItems} color="primary">
                    <ShoppingCartIcon />
                  </StyledBadge>
                </CartButton>
                
                {/* User Menu */}
                <Box sx={{ ml: 2 }}>
                  <IconButton
                    edge="end"
                    aria-label="account of current user"
                    aria-controls="menu-appbar"
                    aria-haspopup="true"
                    onClick={handleProfileMenuOpen}
                    color="inherit"
                  >
                    <Avatar 
                      sx={{ 
                        width: 32, 
                        height: 32, 
                        bgcolor: theme.palette.primary.main,
                        fontSize: '0.875rem',
                        fontWeight: 'bold'
                      }}
                    >
                      {user?.name?.charAt(0).toUpperCase() || <PersonIcon />}
                    </Avatar>
                  </IconButton>
                  <Menu
                    id="menu-appbar"
                    anchorEl={anchorEl}
                    anchorOrigin={{
                      vertical: 'bottom',
                      horizontal: 'right',
                    }}
                    keepMounted
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                  >
                    <MenuItem component={Link} to="/profile" onClick={handleMenuClose}>
                      <ListItemIcon>
                        <PersonIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Profile" />
                    </MenuItem>
                    <MenuItem component={Link} to="/orders" onClick={handleMenuClose}>
                      <ListItemIcon>
                        <ReceiptIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Orders" />
                    </MenuItem>
                    <Divider />
                    <MenuItem onClick={handleLogout}>
                      <ListItemIcon>
                        <ExitToAppIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Logout" />
                    </MenuItem>
                  </Menu>
                </Box>
              </>
            ) : (
              <Box>
                <Button 
                  variant="outlined" 
                  color="primary" 
                  component={Link} 
                  to="/login"
                  startIcon={<LoginIcon />}
                  sx={{ mr: 1 }}
                >
                  Login
                </Button>
                <Button 
                  variant="contained" 
                  color="primary" 
                  component={Link} 
                  to="/register"
                  startIcon={<PersonAddIcon />}
                >
                  Register
                </Button>
              </Box>
            )}
          </Box>
        </Toolbar>
      </Container>
      
      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={handleMobileMenuToggle}
      >
        <Box
          sx={{ width: 250 }}
          role="presentation"
          onClick={handleMobileMenuToggle}
        >
          <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BrandLogo variant="h6">
              <LocalPizzaIcon /> Pizza Delivery
            </BrandLogo>
          </Box>
          <Divider />
          <List>
            <ListItem button component={Link} to="/">
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="Home" />
            </ListItem>
            
            {isAuthenticated && (
              <>
                <ListItem button component={Link} to="/dashboard">
                  <ListItemIcon>
                    <DashboardIcon />
                  </ListItemIcon>
                  <ListItemText primary="Menu" />
                </ListItem>
                <ListItem button component={Link} to="/customize-pizza">
                  <ListItemIcon>
                    <LocalPizzaIcon />
                  </ListItemIcon>
                  <ListItemText primary="Customize Pizza" />
                </ListItem>
                <ListItem button component={Link} to="/orders">
                  <ListItemIcon>
                    <ReceiptIcon />
                  </ListItemIcon>
                  <ListItemText primary="My Orders" />
                </ListItem>
                <ListItem button component={Link} to="/cart">
                  <ListItemIcon>
                    <Badge badgeContent={totalItems} color="primary">
                      <ShoppingCartIcon />
                    </Badge>
                  </ListItemIcon>
                  <ListItemText primary="Cart" />
                </ListItem>
                <ListItem button component={Link} to="/profile">
                  <ListItemIcon>
                    <PersonIcon />
                  </ListItemIcon>
                  <ListItemText primary="Profile" />
                </ListItem>
              </>
            )}
            
            {isAuthenticated && user?.role === 'admin' && (
              <>
                <Divider />
                <ListItem button component={Link} to="/admin/dashboard">
                  <ListItemIcon>
                    <AdminIcon />
                  </ListItemIcon>
                  <ListItemText primary="Admin Dashboard" />
                </ListItem>
                <ListItem button component={Link} to="/admin/inventory">
                  <ListItemIcon>
                    <InventoryIcon />
                  </ListItemIcon>
                  <ListItemText primary="Inventory" />
                </ListItem>
                <ListItem button component={Link} to="/admin/orders">
                  <ListItemIcon>
                    <ReceiptIcon />
                  </ListItemIcon>
                  <ListItemText primary="Orders" />
                </ListItem>
              </>
            )}
            
            {!isAuthenticated ? (
              <>
                <Divider />
                <ListItem button component={Link} to="/login">
                  <ListItemIcon>
                    <LoginIcon />
                  </ListItemIcon>
                  <ListItemText primary="Login" />
                </ListItem>
                <ListItem button component={Link} to="/register">
                  <ListItemIcon>
                    <PersonAddIcon />
                  </ListItemIcon>
                  <ListItemText primary="Register" />
                </ListItem>
              </>
            ) : (
              <>
                <Divider />
                <ListItem button onClick={handleLogout}>
                  <ListItemIcon>
                    <ExitToAppIcon />
                  </ListItemIcon>
                  <ListItemText primary="Logout" />
                </ListItem>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </StyledAppBar>
  );
};

export default Header;