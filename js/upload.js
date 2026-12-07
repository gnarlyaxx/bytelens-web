// ============================================================
// ByteLens — Upload & Service Modals
// ============================================================

(function () {
    const { showModal, hideModal, showToast } = window.ByteLens;

    // --- Upload Modal ---
    const uploadModal = document.getElementById('uploadModal');
    const btnUpload = document.getElementById('btnUpload');
    const closeUploadModalBtn = document.getElementById('closeUploadModal');
    const closeUploadBtn = document.getElementById('closeUploadBtn');

    function openUploadModal() {
        if (!window.ByteLens.isLoggedIn) {
            window.ByteLens.openLoginWarning();
            return;
        }
        showModal(uploadModal);
    }

    function closeUploadModal() {
        hideModal(uploadModal);
    }

    btnUpload.addEventListener('click', openUploadModal);
    closeUploadModalBtn.addEventListener('click', closeUploadModal);
    closeUploadBtn.addEventListener('click', closeUploadModal);

    // --- Service Upload Modal ---
    const serviceUploadModal = document.getElementById('serviceUploadModal');
    const btnOfferService = document.getElementById('btnOfferService');
    const closeServiceModalBtn = document.getElementById('closeServiceModal');
    const closeServiceBtn = document.getElementById('closeServiceBtn');

    function openServiceModal() {
        if (!window.ByteLens.isLoggedIn) {
            window.ByteLens.openLoginWarning();
            return;
        }
        showModal(serviceUploadModal);
    }

    function closeServiceModal() {
        hideModal(serviceUploadModal);
    }

    btnOfferService.addEventListener('click', openServiceModal);
    closeServiceModalBtn.addEventListener('click', closeServiceModal);
    closeServiceBtn.addEventListener('click', closeServiceModal);

    // --- Service Type Tabs ---
    const serviceTypeTabs = document.querySelectorAll('.service-type-tab');
    const activeServiceClasses = ['border-amber-600', 'dark:border-amber-500', 'bg-amber-50', 'dark:bg-amber-950/30', 'text-amber-700', 'dark:text-amber-400'];
    const inactiveServiceClasses = ['border-stone-200', 'dark:border-neutral-800', 'text-neutral-500', 'dark:text-neutral-400'];

    serviceTypeTabs.forEach((tab) => {
        tab.addEventListener('click', (e) => {
            serviceTypeTabs.forEach((t) => {
                t.classList.remove(...activeServiceClasses);
                t.classList.add(...inactiveServiceClasses);
            });
            e.target.classList.remove(...inactiveServiceClasses);
            e.target.classList.add(...activeServiceClasses);
        });
    });

    // --- Upload Tabs ---
    const uploadTabs = document.querySelectorAll('.upload-tab');
    const batchTitleHint = document.getElementById('batchTitleHint');

    uploadTabs.forEach((tab) => {
        tab.addEventListener('click', (e) => {
            uploadTabs.forEach((t) => {
                t.classList.remove('opacity-100', 'border-amber-600', 'dark:border-amber-500');
                t.classList.add('opacity-50', 'border-transparent');
            });
            e.target.classList.remove('opacity-50', 'border-transparent');
            e.target.classList.add('opacity-100', 'border-amber-600', 'dark:border-amber-500');

            const target = e.target.getAttribute('data-target');
            if (target === 'batch') {
                batchTitleHint.classList.remove('hidden');
            } else {
                batchTitleHint.classList.add('hidden');
            }
        });
    });

    const uploadIconSvg =
        '<div class="w-12 h-12 rounded-xl bg-stone-100 dark:bg-neutral-800 text-neutral-600 dark:text-stone-300 flex items-center justify-center mx-auto mb-3">' +
        '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>' +
        '</div>';

    const checkIconSvg =
        '<div class="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto mb-3">' +
        '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 6L9 17l-5-5"/></svg>' +
        '</div>';

    // --- Upload Form File Input ---
    const dropZone = uploadModal?.querySelector('.border-dashed');
    if (dropZone) {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/jpeg,image/png';
        fileInput.multiple = true;
        fileInput.style.display = 'none';
        fileInput.id = 'uploadFileInput';
        dropZone.appendChild(fileInput);

        let selectedFiles = [];

        function renderSelectedState(files) {
            const names = files.map((f) => f.name).join(', ');
            dropZone.innerHTML = `
                ${checkIconSvg}
                <p class="font-semibold text-emerald-700 dark:text-emerald-400 text-sm">${files.length} file(s) selected</p>
                <p class="text-xs text-neutral-500 mt-1.5 truncate max-w-full">${names}</p>
                <p class="text-xs text-amber-600 dark:text-amber-500 mt-2.5 cursor-pointer hover:underline">Click to change</p>
            `;
            dropZone.appendChild(fileInput);
        }

        function renderDefaultDropZone() {
            dropZone.innerHTML = `
                ${uploadIconSvg}
                <p class="font-medium text-sm sm:text-base">Drag and drop your photos here, or click to browse</p>
                <p class="text-xs text-neutral-500 mt-1.5">Supports High-Res JPG, PNG (Max 50MB)</p>
            `;
            dropZone.appendChild(fileInput);
        }

        dropZone.addEventListener('click', () => fileInput.click());

        fileInput.addEventListener('change', (e) => {
            selectedFiles = Array.from(e.target.files);
            if (selectedFiles.length > 0) renderSelectedState(selectedFiles);
        });

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('border-amber-600', 'dark:border-amber-500', 'bg-stone-100', 'dark:bg-neutral-800/60');
        });
        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('border-amber-600', 'dark:border-amber-500', 'bg-stone-100', 'dark:bg-neutral-800/60');
        });
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('border-amber-600', 'dark:border-amber-500', 'bg-stone-100', 'dark:bg-neutral-800/60');
            const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/'));
            if (files.length > 0) {
                selectedFiles = files;
                renderSelectedState(files);
            }
        });

        const uploadPublishBtn = document.getElementById('btnUploadPublish');
        if (uploadPublishBtn) {
            uploadPublishBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (selectedFiles.length === 0) {
                    showToast('Please select at least one photo to upload.', 'warning');
                    return;
                }
                showToast('Photos uploaded successfully.', 'success');
                closeUploadModal();
                selectedFiles = [];
                renderDefaultDropZone();
            });
        }
    }

    const publishServiceBtn = document.getElementById('btnPublishService');
    if (publishServiceBtn) {
        publishServiceBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Service published successfully.', 'success');
            closeServiceModal();
        });
    }

    // Expose functions
    window.ByteLens.closeUploadModal = closeUploadModal;
    window.ByteLens.closeServiceModal = closeServiceModal;
})();
