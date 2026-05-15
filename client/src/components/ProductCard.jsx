import { Box, Button, Card, CardActionArea, CardContent, Chip, IconButton, Rating, Stack, Typography } from '@mui/material';
import { FavoriteBorder, ShoppingCart, Visibility } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { addToCart } from '../redux/cartSlice.js';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAdd = (event) => {
    event.preventDefault();
    dispatch(addToCart(product));
    toast.success('Added to cart');
  };

  return (
    <Card
      component="article"
      sx={{
        height: '100%',
        minHeight: { xs: 392, sm: 410 },
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        background:
          'linear-gradient(145deg, rgba(30,41,59,0.92), rgba(15,23,42,0.82))',
        border: '1px solid rgba(148,163,184,0.16)',
        boxShadow: '0 18px 54px rgba(2, 6, 23, 0.34)',
        transition: 'border-color 240ms ease, box-shadow 240ms ease, transform 240ms ease',
        '&:hover': {
          transform: 'translateY(-8px)',
          borderColor: 'rgba(56,189,248,0.42)',
          boxShadow: '0 26px 78px rgba(6, 182, 212, 0.18), 0 24px 70px rgba(2, 6, 23, 0.52)'
        },
        '&:hover .product-image': {
          transform: 'scale(1.055)'
        }
      }}
    >
      <IconButton
        color="secondary"
        aria-label="wishlist"
        size="small"
        sx={{
          position: 'absolute',
          top: 14,
          right: 14,
          zIndex: 2,
          color: '#fff',
          bgcolor: 'rgba(15,23,42,0.56)',
          border: '1px solid rgba(255,255,255,0.16)',
          backdropFilter: 'blur(12px)',
          '&:hover': { bgcolor: 'rgba(236,72,153,0.26)' }
        }}
      >
        <FavoriteBorder fontSize="small" />
      </IconButton>
      {product.discount ? (
        <Chip
          label={`${product.discount}% OFF`}
          size="small"
          sx={{
            position: 'absolute',
            top: 14,
            left: 14,
            zIndex: 2,
            height: 28,
            color: '#fff',
            fontWeight: 900,
            bgcolor: 'rgba(59,130,246,0.86)',
            border: '1px solid rgba(255,255,255,0.18)',
            backdropFilter: 'blur(12px)',
            '& .MuiChip-label': { px: 1.1 }
          }}
        />
      ) : null}
      <CardActionArea
        component={Link}
        to={`/products/${product._id}`}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          flex: 1,
          color: 'inherit'
        }}
      >
        <Box
          className="product-media"
          sx={{
            width: '100%',
            height: { xs: 208, sm: 220, md: 232 },
            display: 'grid',
            placeItems: 'center',
            p: 0,
            flexShrink: 0,
            overflow: 'hidden',
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, transparent 44%, rgba(15,23,42,0.32) 100%)'
            }
          }}
        >
          {product.images?.[0] ? (
            <Box
              component="img"
              className="product-image"
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center center',
                maxWidth: '100%',
                maxHeight: '100%',
                borderRadius: 0,
                display: 'block',
                transition: 'transform 420ms ease'
              }}
            />
          ) : (
            <Typography
              variant="h6"
              sx={{
                maxWidth: 180,
                textAlign: 'center',
                fontWeight: 800,
                lineHeight: 1.2,
                fontSize: { xs: '1rem', sm: '1.1rem' }
              }}
            >
              {product.brand || product.category}
            </Typography>
          )}
        </Box>
        <CardContent
          sx={{
            p: { xs: 2, sm: 2.25 },
            flex: 1,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 1.25,
            '&:last-child': { pb: { xs: 2, sm: 2.25 } }
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"
            gap={1.5}
            sx={{ width: '100%' }}
          >
            <Box sx={{ minWidth: 0, flex: '1 1 auto', pr: 0.5 }}>
              <Typography
                color="secondary"
                sx={{
                  fontSize: 12,
                  fontWeight: 900,
                  letterSpacing: 0.6,
                  mb: 0.45,
                  textTransform: 'uppercase',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              >
                {product.brand}
              </Typography>
              <Typography
                component="h3"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '1rem', sm: '1.06rem' },
                  lineHeight: 1.28,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  overflowWrap: 'anywhere'
                }}
              >
                {product.name}
              </Typography>
            </Box>
          </Stack>

          <Typography
            color="text.secondary"
            variant="body2"
            sx={{
              minHeight: 20,
              lineHeight: 1.45,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {product.category}
          </Typography>

          <Typography
            color="rgba(255,255,255,0.58)"
            variant="body2"
            sx={{
              minHeight: 40,
              lineHeight: 1.45,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {product.description}
          </Typography>

          <Stack direction="row" alignItems="center" justifyContent="space-between" gap={1.5}>
            <Stack direction="row" alignItems="baseline" gap={1} sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  color: '#FFFFFF',
                  fontWeight: 900,
                  fontSize: { xs: '1.08rem', sm: '1.16rem' },
                  lineHeight: 1
                }}
              >
                ${product.price}
              </Typography>
              {product.oldPrice ? (
                <Typography
                  sx={{
                    color: 'rgba(255,255,255,0.42)',
                    textDecoration: 'line-through',
                    fontSize: 13,
                    fontWeight: 700
                  }}
                >
                  ${product.oldPrice}
                </Typography>
              ) : null}
            </Stack>
            <Chip
              label={product.stockStatus || 'In Stock'}
              size="small"
              sx={{
                flexShrink: 0,
                alignSelf: 'center',
                height: 30,
                color: '#FFFFFF',
                fontWeight: 800,
                bgcolor: product.stockStatus === 'Low Stock' ? 'rgba(245,158,11,0.16)' : 'rgba(6,182,212,0.16)',
                border: product.stockStatus === 'Low Stock' ? '1px solid rgba(245,158,11,0.28)' : '1px solid rgba(56,189,248,0.24)',
                '& .MuiChip-label': {
                  px: 1.25,
                  color: '#FFFFFF',
                  fontWeight: 800,
                  lineHeight: 1,
                  display: 'flex',
                  alignItems: 'center'
                }
              }}
            />
          </Stack>

          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            gap={1.5}
            sx={{ pt: 0.5 }}
          >
            <Rating value={product.rating || 4.5} precision={0.1} readOnly size="small" />
            <Typography color="text.secondary" variant="body2">{product.rating || 4.5}</Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
      <Box sx={{ px: { xs: 2, sm: 2.25 }, pb: { xs: 2, sm: 2.25 }, pt: 0 }}>
        <Stack direction="row" gap={1}>
          <Button
            fullWidth
            startIcon={<ShoppingCart fontSize="small" />}
            onClick={handleAdd}
            sx={{
              minHeight: 42,
              color: '#fff',
              borderRadius: 3,
              background: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
              boxShadow: '0 14px 30px rgba(59,130,246,0.28)',
              '&:hover': {
                background: 'linear-gradient(135deg, #22D3EE 0%, #60A5FA 100%)',
                boxShadow: '0 18px 38px rgba(6,182,212,0.32)'
              }
            }}
          >
            Add to Cart
          </Button>
          <Button
            component={Link}
            to={`/products/${product._id}`}
            aria-label={`Quick view ${product.name}`}
            sx={{
              minWidth: 44,
              color: '#fff',
              borderRadius: 3,
              bgcolor: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.12)',
              '&:hover': { bgcolor: 'rgba(6,182,212,0.14)' }
            }}
          >
            <Visibility fontSize="small" />
          </Button>
        </Stack>
      </Box>
    </Card>
  );
}
