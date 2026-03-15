document.addEventListener('DOMContentLoaded', () => {

    const uploadForm = document.getElementById('uploadForm');

    if (uploadForm) {
        uploadForm.addEventListener('submit', e => {
            e.preventDefault();
            const fileInput = uploadForm.querySelector('input[type="file"]');
            const file = fileInput.files[0];

            if (!file) {
                alert('Please select a file to upload!');
                return;
            }

            alert(`"${file.name}" is ready to be uploaded!`);
            fileInput.value = '';
        });
    }

});