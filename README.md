# ShopParas - E-Commerce HTML Theme

A modern, responsive HTML theme for ShopParas shop featuring Dry Fruits, Salajeet, Herbal Products, and Handicrafts. This theme is designed to be easily converted to WooCommerce.

## Features

- Responsive design that works on all devices
- Modern and clean interface
- Product filtering functionality
- Shopping cart integration ready
- Mobile-friendly navigation
- Smooth animations and transitions
- Category-based product organization
- Contact form and newsletter subscription

## File Structure

```
shopparas/
├── index.html                  # Homepage
├── products.html               # All products page
├── category-dry-fruits.html    # Dry fruits category page
├── category-salajeet.html      # Salajeet category page
├── category-herbal.html        # Herbal products category page
├── category-handicraft.html    # Handicrafts category page
├── css/
│   └── style.css              # Main stylesheet
├── js/
│   └── script.js              # JavaScript functionality
├── img/
│   ├── logo.jpeg              # Your logo
│   └── products/              # Product images (to be added)
└── README.md                  # This file
```

## Product Categories

### Dry Fruits (9 products)
1. Apricot Kernel
2. Organic Apricots
3. Sulphur Apricots
4. Walnut Kernel
5. Kilao
6. Almond Kernel
7. Mulberry
8. Dry Cherry
9. Pine Nuts

### Salajeet (5 products)
1. Salajeet 10g Jar
2. Salajeet 15g Jar
3. Salajeet 20g Jar
4. Salajeet 50g Jar
5. Salajeet Energy Bar

### Herbal Products (6 products)
1. Tumoro Tea
2. Wild Mint
3. Safflower
4. Sea Buckthorn
5. Sea Buckthorn Face Serum
6. Ishkeen (Gul e Yasmeen)

### Handicrafts (6 products)
1. Commercial Cap with Feather (Men)
2. Handmade Cap with Original Feather (Men)
3. Handmade Cap with Silsila (Girls)
4. Traditional Shuqa
5. Shawl (Men)
6. Shawl (Women)

## Setup Instructions

1. Add your product images to the `img/products/` folder with the following naming convention:
   - apricot-kernel.jpg
   - organic-apricots.jpg
   - sulphur-apricots.jpg
   - walnut-kernel.jpg
   - etc.

2. Update contact information in all HTML files:
   - Address
   - Phone number
   - Email address

3. Update social media links in the footer section

4. Customize prices in the product cards as needed

## Converting to WooCommerce

### Step 1: Set up WordPress & WooCommerce
1. Install WordPress on your hosting
2. Install and activate WooCommerce plugin
3. Complete WooCommerce setup wizard

### Step 2: Create a Custom Theme
1. Create a new folder in `wp-content/themes/shopparas/`
2. Create the following essential files:

#### style.css
```css
/*
Theme Name: ShopParas
Theme URI: https://yoursite.com
Description: Custom WooCommerce theme for ShopParas
Version: 1.0
Author: Your Name
*/

/* Copy content from css/style.css */
```

#### functions.php
```php
<?php
// Enable WooCommerce support
function shopparas_add_woocommerce_support() {
    add_theme_support('woocommerce');
    add_theme_support('wc-product-gallery-zoom');
    add_theme_support('wc-product-gallery-lightbox');
    add_theme_support('wc-product-gallery-slider');
}
add_action('after_setup_theme', 'shopparas_add_woocommerce_support');

// Enqueue scripts and styles
function shopparas_scripts() {
    wp_enqueue_style('shopparas-style', get_stylesheet_uri());
    wp_enqueue_style('font-awesome', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');
    wp_enqueue_script('shopparas-script', get_template_directory_uri() . '/js/script.js', array(), '1.0', true);
}
add_action('wp_enqueue_scripts', 'shopparas_scripts');

// Register navigation menu
register_nav_menus(array(
    'primary' => __('Primary Menu', 'shopparas'),
));
?>
```

#### header.php
Convert the `<header>` section from index.html to PHP:

```php
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php wp_title('|', true, 'right'); bloginfo('name'); ?></title>
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>

<header class="header">
    <div class="container">
        <div class="header-content">
            <div class="logo">
                <a href="<?php echo home_url(); ?>">
                    <img src="<?php echo get_template_directory_uri(); ?>/img/logo.jpeg" alt="<?php bloginfo('name'); ?>">
                </a>
            </div>
            <nav class="nav-menu" id="navMenu">
                <?php
                wp_nav_menu(array(
                    'theme_location' => 'primary',
                    'container' => false,
                ));
                ?>
            </nav>
            <div class="header-icons">
                <a href="#search" class="icon"><i class="fas fa-search"></i></a>
                <a href="<?php echo wc_get_cart_url(); ?>" class="icon">
                    <i class="fas fa-shopping-cart"></i>
                    <span class="cart-count"><?php echo WC()->cart->get_cart_contents_count(); ?></span>
                </a>
                <button class="menu-toggle" id="menuToggle">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
        </div>
    </div>
</header>
```

#### footer.php
Convert the `<footer>` section:

```php
<footer class="footer">
    <div class="container">
        <div class="footer-content">
            <div class="footer-section">
                <h3><?php bloginfo('name'); ?></h3>
                <p><?php bloginfo('description'); ?></p>
                <div class="social-links">
                    <a href="#"><i class="fab fa-facebook"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                    <a href="#"><i class="fab fa-twitter"></i></a>
                    <a href="#"><i class="fab fa-whatsapp"></i></a>
                </div>
            </div>
            <!-- Rest of footer content -->
        </div>
        <div class="footer-bottom">
            <p>&copy; <?php echo date('Y'); ?> <?php bloginfo('name'); ?>. All rights reserved.</p>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
```

#### index.php
```php
<?php get_header(); ?>

<!-- Convert index.html content here -->

<?php get_footer(); ?>
```

#### woocommerce.php
```php
<?php get_header(); ?>

<div class="container">
    <?php woocommerce_content(); ?>
</div>

<?php get_footer(); ?>
```

### Step 3: Import Products

1. Go to WordPress Admin > Products > Add New
2. Create products for each category
3. Add product images, descriptions, and prices
4. Assign products to appropriate categories

Or use CSV import:
1. Go to Products > Import
2. Prepare a CSV file with your products
3. Map fields and import

### Step 4: Configure WooCommerce

1. Set up payment gateways (WooCommerce > Settings > Payments)
2. Configure shipping options (WooCommerce > Settings > Shipping)
3. Set up tax rates if applicable
4. Configure email notifications

### Step 5: Additional Customizations

1. Install recommended plugins:
   - Yoast SEO
   - WooCommerce PDF Invoices
   - Contact Form 7

2. Customize product templates by copying WooCommerce templates:
   - Copy from `wp-content/plugins/woocommerce/templates/`
   - Paste to `wp-content/themes/shopparas/woocommerce/`

### Key WooCommerce Template Files

- `archive-product.php` - Shop page (like products.html)
- `single-product.php` - Individual product page
- `taxonomy-product_cat.php` - Category pages (like category-*.html)
- `cart.php` - Shopping cart
- `checkout.php` - Checkout page

## Customization Tips

1. Colors: Update CSS variables in `style.css`:
   ```css
   :root {
       --primary-color: #2c7a3f;
       --secondary-color: #f39c12;
       /* etc. */
   }
   ```

2. Logo: Replace `img/logo.jpeg` with your logo

3. Fonts: Add custom fonts in the CSS file

4. Product Grid: Modify grid columns in `.product-grid` class

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Credits

- Font Awesome Icons: https://fontawesome.com
- Google Fonts (if used)

## Support

For questions about WooCommerce conversion, refer to:
- WooCommerce Documentation: https://woocommerce.com/documentation/
- WordPress Codex: https://codex.wordpress.org/

## License

This theme is provided as-is for your use with ShopParas.
