$(document).ready(function () {
    const apiUrl = "https://finalproject.site/api/v1/movies";

    // Fetch all movies and display them
    function fetchMovies() {
        $.get(apiUrl, function (data) {
            const tableBody = $("#movie-list tbody");
            tableBody.empty();
            data.forEach(movie => {
                tableBody.append(`
                    <tr>
                        <td>${movie.id}</td>
                        <td>${movie.title}</td>
                        <td>${movie.genre}</td>
                        <td>${movie.director}</td>
                        <td>
                            <button class="edit-btn" data-id="${movie.id}">Edit</button>
                            <button class="delete-btn" data-id="${movie.id}">Delete</button>
                        </td>
                    </tr>
                `);
            });
        }).fail(function (xhr, status, error) {
            console.error("Error fetching movies:", xhr.responseText);
            alert("Error fetching movies. Please try again later.");
        });
    }

    // Add or update a movie
    $("#movie-form").submit(function (e) {
        e.preventDefault();
        const movieId = $("#movie-id").val();
        const movieData = {
            title: $("#movie_title").val().trim(),
            genre: $("#movie_genre").val().trim(),
            director: $("#movie_director").val().trim(),
        };

        if (!movieData.title || !movieData.genre || !movieData.director) {
            alert("All fields are required.");
            return;
        }

        if (movieId) {
            // Update movie
            console.log("Updating movie with data:", movieData); // Log the data being sent
            $.ajax({
                url: `${apiUrl}/${movieId}`,
                type: "PUT",
                contentType: "application/json",
                data: JSON.stringify(movieData),
                success: function () {
                    alert("Movie updated successfully!");
                    $("#movie-form")[0].reset();
                    fetchMovies();
                },
                error: function (xhr) {
                    console.error("Error updating movie:", xhr.responseText);
                    alert(`Error updating movie: ${xhr.responseText || "An unknown error occurred. Please try again."}`);
                },
            });
        } else {
            // Add new movie
            $.ajax({
                url: apiUrl,
                type: "POST",
                contentType: "application/json",
                data: JSON.stringify(movieData),
                success: function () {
                    alert("Movie added successfully!");
                    $("#movie-form")[0].reset();
                    fetchMovies();
                },
                error: function (xhr) {
                    console.error("Error adding movie:", xhr.responseText);
                    alert(`Error adding movie: ${xhr.responseText}`);
                },
            });
        }
    });

    // Handle edit button click
    $(document).on("click", ".edit-btn", function () {
        const movieId = $(this).data("id");
        $.get(`${apiUrl}/${movieId}`, function (movie) {
            $("#movie-id").val(movie.id);
            $("#movie_title").val(movie.title);
            $("#movie_genre").val(movie.genre);
            $("#movie_director").val(movie.director);
        }).fail(function (xhr) {
            console.error("Error fetching movie details:", xhr.responseText);
            alert(`Error fetching movie details: ${xhr.responseText}`);
        });
    });

    // Handle delete button click
    $(document).on("click", ".delete-btn", function () {
        const movieId = $(this).data("id");
        if (confirm("Are you sure you want to delete this movie?")) {
            $.ajax({
                url: `${apiUrl}/${movieId}`,
                type: "DELETE",
                success: function () {
                    alert("Movie deleted successfully!");
                    fetchMovies();
                },
                error: function (xhr) {
                    console.error("Error deleting movie:", xhr.responseText);
                    alert(`Error deleting movie: ${xhr.responseText}`);
                },
            });
        }
    });

    // Initial fetch
    fetchMovies();
});