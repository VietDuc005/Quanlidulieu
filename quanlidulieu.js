let data = [
            { id: 1, data: "Data 1", date: "30/07", email: "cuong2014qb@gmail.com", renewal: 0 },
            { id: 2, data: "Data 2", date: "24/7", email: "humcensolutions@gmail.com", renewal: 1 },
            { id: 3, data: "Data 3", date: "27/7", email: "Hienanhofficial@gmail.com", renewal: 0 }
        ];
        let currentEditId = null;
        let nextId = 4;

        function renderTable() {
            const tbody = document.querySelector('#dataTable tbody');
            tbody.innerHTML = '';
            
            data.forEach((item, index) => {
                const row = tbody.insertRow();
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${item.date}</td>
                    <td>${item.email}</td>
                    <td>
                        <span style="
                            padding: 6px 12px; 
                            border-radius: 20px; 
                            font-size: 12px; 
                            font-weight: bold;
                            ${item.renewal == 1 ? 
                                'background: linear-gradient(45deg, #43e97b, #38f9d7); color: white;' : 
                                'background: linear-gradient(45deg, #ff9a9e, #fecfef); color: #333;'
                            }
                        ">
                            ${item.renewal == 1 ? '✅ Đã gia hạn' : '⏳ Chưa gia hạn'}
                        </span>
                    </td>
                    <td>
                        <button class="btn btn-warning" onclick="editData(${item.id})" style="margin-right: 5px;">
                            ✏️ Sửa
                        </button>
                        <button class="btn btn-danger" onclick="deleteData(${item.id})">
                            🗑️ Xóa
                        </button>
                    </td>
                `;
            });
            
            updateStats();
        }

        function updateStats() {
            const total = data.length;
            const renewed = data.filter(item => item.renewal == 1).length;
            const notRenewed = total - renewed;
            
            document.getElementById('totalRecords').textContent = total;
            document.getElementById('renewedCount').textContent = renewed;
            document.getElementById('notRenewedCount').textContent = notRenewed;
        }

        function openAddModal() {
            document.getElementById('modalTitle').textContent = 'Thêm dữ liệu mới';
            document.getElementById('dataForm').reset();
            currentEditId = null;
            document.getElementById('dataModal').style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        function editData(id) {
            const item = data.find(d => d.id === id);
            if (item) {
                document.getElementById('modalTitle').textContent = 'Chỉnh sửa dữ liệu';
                document.getElementById('dataValue').value = item.data;
                document.getElementById('registerDate').value = item.date;
                document.getElementById('email').value = item.email;
                document.getElementById('renewal').value = item.renewal;
                currentEditId = id;
                document.getElementById('dataModal').style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        }

        function deleteData(id) {
            if (confirm('Bạn có chắc chắn muốn xóa dữ liệu này?')) {
                data = data.filter(item => item.id !== id);
                renderTable();
            }
        }

        function saveData() {
            const form = document.getElementById('dataForm');
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const newData = {
                data: document.getElementById('dataValue').value,
                date: document.getElementById('registerDate').value,
                email: document.getElementById('email').value,
                renewal: parseInt(document.getElementById('renewal').value)
            };

            if (currentEditId) {
                const index = data.findIndex(item => item.id === currentEditId);
                data[index] = { ...data[index], ...newData };
            } else {
                data.push({ id: nextId++, ...newData });
            }

            renderTable();
            closeModal();
        }

        function closeModal() {
            document.getElementById('dataModal').style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        function searchTable() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const rows = document.querySelectorAll('#dataTable tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        }

        // Đóng modal khi click bên ngoài
        window.onclick = function(event) {
            const modal = document.getElementById('dataModal');
            if (event.target === modal) {
                closeModal();
            }
        }

        // Khởi tạo bảng
        renderTable();