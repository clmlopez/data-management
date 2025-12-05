$(document).ready(function () {
    const apiUrl = 'https://finalproject.site/api/v1/users';

    function fetchData() {
        $.ajax({
            url: apiUrl,
            method: 'GET',
            success: function (data) {
                const tableBody = $('#user-list tbody');
                tableBody.empty(); // Clear existing rows
    
                // Check if data is empty
                if (data.length === 0) {
                    tableBody.append('<tr><td colspan="5">No users found.</td></tr>');
                    return;
                }
    
                data.forEach(userinfo => {
                    const row = `<tr id="user-${userinfo.id}">
                        <td>${userinfo.id}</td>
                        <td>${userinfo.name}</td>
                        <td>${userinfo.email}</td>
                        <td>${userinfo.username}</td>
                        <td>
                            <button class="button button-edit" onclick="editUser(${userinfo.id})">Edit</button>
                            <button class="button button-delete" onclick="deleteUser(${userinfo.id})">Delete</button>
                        </td>
                    </tr>`;
                    tableBody.append(row);
                });
            },
            error: function (xhr, status, error) {
                alert('Error fetching users: ' + xhr.responseText);
            }
        });
    }
    

    $('#user-form').submit(function (e) {
        e.preventDefault();
        
        // Retrieve form data
        const userId = $('#user-id').val();
        const userData = {
            name: $('#user_name').val(),
            email: $('#user_email').val(),
            username: $('#user_username').val()
        };
    
        // Validate form inputs
        if (!userData.name || !userData.email || !userData.username) {
            alert('Please fill out all fields.');
            return;
        }
    
        // Decide on the method (POST for new user, PUT for update)
        const method = userId ? 'PUT' : 'POST';
        const url = userId ? `${apiUrl}/${userId}` : apiUrl;
    
        // Make AJAX request to save the user
        $.ajax({
            url: url,
            method: method,
            data: JSON.stringify(userData), // Sending JSON data
            contentType: 'application/json',
            success: function () {
                alert('User saved successfully');
                fetchData(); // Reload user list
                resetForm(); // Reset the form
            },
            error: function (xhr, status, error) {
                alert('Error saving user: ' + xhr.responseText); // Show specific error response from the server
            }
        });
    });
    

    window.editUser = function (id) {
        $.ajax({
            url: `${apiUrl}/${id}`,
            method: 'GET',
            success: function (userinfo) {
                $('#user-id').val(userinfo.id);
                $('#user_name').val(userinfo.name);
                $('#user_email').val(userinfo.email);
                $('#user_username').val(userinfo.username);
            },
            error: function () {
                alert('Error fetching user');
            }
        });
    };

    window.deleteUser = function (id) {
        if (confirm('Are you sure you want to delete this user?')) {
            $.ajax({
                url: `${apiUrl}/${id}`,
                method: 'DELETE',
                success: function () {
                    alert('User deleted successfully');
                    fetchData();
                },
                error: function () {
                    alert('Error deleting user');
                }
            });
        }
    };

    function resetForm() {
        $('#user-id').val(''); // Clear hidden ID field (for updates)
        $('#user-form')[0].reset(); // Reset form fields
    }
    

    fetchData();
});