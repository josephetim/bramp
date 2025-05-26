const deleteUser = async (email) => {

    try {
  const response = await fetch('https://bramp-server.onrender.com/deleteuser/user', {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }), // ✅ must match backend expectation
  });


  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }

  const result = await response.json();
  console.log('User deleted:', result);
} catch (error) {
  console.error('Failed to delete user:', error.message);
}
};

//deleteUser("josephetim211@gmail.com")