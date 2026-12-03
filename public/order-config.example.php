<?php
// Copy this file to order-config.php on the server and edit the values.
// order-config.php is ignored by git, so your real addresses stay out of GitHub.
return [
    'to'      => 'orders@your-domain.com',   // inbox that receives new orders
    'from'    => 'no-reply@your-domain.com', // an address on the same domain as the website
    'subject' => 'New order from the website',
];
