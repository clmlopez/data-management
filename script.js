$(document).ready(function () {
    const apiUrl = 'https://finalproject.site/api/v1/users'; // Ensure this endpoint is correct for fetching users

    // Fetch and display data
    function fetchProducts() {
        $.ajax({
            url: apiUrl,
            method: 'GET',
            success: function (data) {
                const productTableBody = $('#product-list tbody');
                productTableBody.empty(); // Clear previous data

                data.forEach(product => {
                    const row = `<tr id="product-${product.id}">
                        <td>${product.id}</td>
                        <td>${product.product_name}</td>
                        <td>${product.description}</td>
                        <td>${product.product_price}</td>
                        <td>${product.sku}</td>
                        <td>${product.supplier}</td>
                        <td>${product.discount}</td>
                        <td>
                            <button class="button button-edit" onclick="editProduct(${product.id})">Edit</button>
                            <button class="button button-delete" onclick="deleteProduct(${product.id})">Delete</button>
                        </td>
                    </tr>`;
                    productTableBody.append(row);
                });
            },
            error: function (xhr, status, error) {
                alert('Error fetching products');
            }
        });
    }

    // Add or update product
    $('#product-form').submit(function (e) {
        e.preventDefault();

        const productId = $('#product-id').val();
        const productData = {
            product_name: $('#product_name').val(),
            description: $('#description').val(),
            product_price: $('#product_price').val(),
            sku: $('#sku').val(),
            supplier: $('#supplier').val(),
            discount: $('#discount').val()
        };

        const method = productId ? 'PUT' : 'POST';
        const url = productId ? `${apiUrl}/${productId}` : apiUrl;

        $.ajax({
            url: url,
            method: method,
            data: JSON.stringify(productData),
            contentType: 'application/json',
            success: function (data) {
                alert('Product saved successfully');
                fetchProducts();
                resetForm();
            },
            error: function (xhr, status, error) {
                alert('Error saving product');
            }
        });
    });

    // Edit product
    window.editProduct = function (id) { // Make sure editProduct is available globally
        $.ajax({
            url: `${apiUrl}/${id}`,
            method: 'GET',
            success: function (product) {
                $('#product-id').val(product.id);
                $('#product_name').val(product.product_name);
                $('#description').val(product.description);
                $('#product_price').val(product.product_price);
                $('#sku').val(product.sku);
                $('#supplier').val(product.supplier);
                $('#discount').val(product.discount);
            },
            error: function (xhr, status, error) {
                alert('Error fetching product');
            }
        });
    }

    // Delete product
    window.deleteProduct = function (id) { // Make sure deleteProduct is available globally
        if (confirm('Are you sure you want to delete this product?')) {
            $.ajax({
                url: `${apiUrl}/${id}`,
                method: 'DELETE',
                success: function (data) {
                    alert('Product deleted successfully');
                    fetchProducts();
                },
                error: function (xhr, status, error) {
                    alert('Error deleting product');
                }
            });
        }
    }

    // Reset form
    function resetForm() {
        $('#product-id').val('');
        $('#product-form')[0].reset();
    }

    // Initial load of product list
    fetchProducts();
});