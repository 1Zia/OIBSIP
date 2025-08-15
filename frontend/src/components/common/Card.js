import React from 'react';
import { 
  Card as MuiCard, 
  CardHeader, 
  CardContent, 
  CardActions, 
  Typography,
  Box,
  styled
} from '@mui/material';

// Styled components
const StyledCard = styled(MuiCard)(({ theme, hoverable }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.3s ease',
  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.06)',
  borderRadius: theme.shape.borderRadius * 1.5,
  overflow: 'hidden',
  ...(hoverable && {
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: '0 12px 30px rgba(0, 0, 0, 0.12)',
    },
  }),
}));

const StyledCardHeader = styled(CardHeader)(({ theme }) => ({
  padding: theme.spacing(3, 3, 1.5),
  '& .MuiCardHeader-title': {
    fontSize: '1.25rem',
    fontWeight: 600,
    color: theme.palette.text.primary,
  },
  '& .MuiCardHeader-subheader': {
    fontSize: '0.875rem',
    color: theme.palette.text.secondary,
  },
}));

const StyledCardContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(1.5, 3),
  flexGrow: 1,
}));

const StyledCardFooter = styled(CardActions)(({ theme }) => ({
  padding: theme.spacing(1.5, 3),
  borderTop: `1px solid ${theme.palette.divider}`,
  backgroundColor: theme.palette.background.default,
}));

const Card = ({
  children,
  title,
  subtitle,
  footer,
  className = '',
  hoverable = false,
  ...props
}) => {
  return (
    <StyledCard hoverable={hoverable} className={className} {...props}>
      {(title || subtitle) && (
        <StyledCardHeader
          title={title}
          subheader={subtitle}
        />
      )}
      <StyledCardContent>{children}</StyledCardContent>
      {footer && <StyledCardFooter>{footer}</StyledCardFooter>}
    </StyledCard>
  );
};

export default Card;