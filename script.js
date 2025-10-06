
    let employees = [];
    let editIndex = null;

    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const addBtn = document.getElementById('addBtn');
    const updateBtn = document.getElementById('updateBtn');
    const employeeList = document.getElementById('employeeList');

    // Add Employee
    addBtn.addEventListener('click', () => {
      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();

 if (name === "" || phone === "") {
        alert("Please fill both fields!");
        return;
      }
     

      employees.push({ name, phone });
      renderList();
      clearInputs();
    });

    // Update Employee
    updateBtn.addEventListener('click', () => {
      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();

      if (name === "" || phone === "") {
        alert("Please fill both fields!");
        return;
      }

      employees[editIndex] = { name, phone };
      renderList();
      clearInputs();
      addBtn.classList.remove('d-none');
      updateBtn.classList.add('d-none');
    });

    // Render List
    function renderList() {
      employeeList.innerHTML = "";
      employees.forEach((emp, index) => {
        const li = document.createElement('li');
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
          <div>
            <strong>${emp.name}</strong> <br>
            <small>${emp.phone}</small>
          </div>
          <div>
            <button class="btn btn-sm btn-warning me-2" onclick="editEmployee(${index})">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${index})">Delete</button>
          </div>
        `;
        employeeList.appendChild(li);
      });
    }

    // Edit Employee
    window.editEmployee = function(index) {
      editIndex = index;
      const emp = employees[index];
      nameInput.value = emp.name;
      phoneInput.value = emp.phone;
      addBtn.classList.add('d-none');
      updateBtn.classList.remove('d-none');
    };

    // Delete Employee
    window.deleteEmployee = function(index) {
      if (confirm("Are you sure you want to delete this employee?")) {
        employees.splice(index, 1);
        renderList();
      }
    };

    // Clear Inputs
    function clearInputs() {
      nameInput.value = "";
      phoneInput.value = "";
    }
  