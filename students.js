$(document).ready(function() {
    const apiUrl = 'https://finalproject.site/api/v1/students';

    // Fetch and display students
    function fetchStudents() {
        $.ajax({
            url: apiUrl,
            method: 'GET',
            success: function(response) {
                $('#student-list tbody').empty();
                response.forEach(student => {
                    $('#student-list tbody').append(`
                        <tr data-id="${student.id}">
                            <td>${student.id}</td>
                            <td>${student.name}</td>
                            <td>${student.grade}</td>
                            <td>${student.course}</td>
                            <td>
                                <button class="edit-btn">Edit</button>
                                <button class="delete-btn">Delete</button>
                            </td>
                        </tr>
                    `);
                });
            },
            error: function() {
                alert('Error fetching student data');
            }
        });
    }

    // Add or update student
    $('#student-form').on('submit', function(e) {
        e.preventDefault();

        const studentId = $('#student-id').val();
        const studentData = {
            name: $('#student_name').val(),
            grade: $('#student_grade').val(),
            course: $('#student_course').val()
        };

        if (studentId) {
            // Update existing student
            $.ajax({
                url: `${apiUrl}/${studentId}`,
                method: 'PUT',
                data: studentData,
                success: function() {
                    alert('Student updated successfully');
                    fetchStudents();
                    $('#student-form')[0].reset();
                },
                error: function() {
                    alert('Error updating student');
                }
            });
        } else {
            // Add new student
            $.ajax({
                url: apiUrl,
                method: 'POST',
                data: studentData,
                success: function() {
                    alert('Student added successfully');
                    fetchStudents();
                    $('#student-form')[0].reset();
                },
                error: function() {
                    alert('Error adding student');
                }
            });
        }
    });

    // Edit student
    $('#student-list').on('click', '.edit-btn', function() {
        const studentRow = $(this).closest('tr');
        const studentId = studentRow.data('id');
        const studentName = studentRow.find('td').eq(1).text();
        const studentGrade = studentRow.find('td').eq(2).text();
        const studentCourse = studentRow.find('td').eq(3).text();

        $('#student-id').val(studentId);
        $('#student_name').val(studentName);
        $('#student_grade').val(studentGrade);
        $('#student_course').val(studentCourse);
    });

    // Delete student
    $('#student-list').on('click', '.delete-btn', function() {
        const studentId = $(this).closest('tr').data('id');

        if (confirm('Are you sure you want to delete this student?')) {
            $.ajax({
                url: `${apiUrl}/${studentId}`,
                method: 'DELETE',
                success: function() {
                    alert('Student deleted successfully');
                    fetchStudents();
                },
                error: function() {
                    alert('Error deleting student');
                }
            });
        }
    });

    // Initial fetch of students
    fetchStudents();
});