function generateTicket() {
  const nameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const githubInput = document.getElementById('github');
  const avatarInput = document.getElementById('avatarInput');
  const uploadBox = document.getElementById("uploadBox");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const github = githubInput.value.trim();
  const avatar = avatarInput.files[0];

  const nameErrorText = document.querySelector("#nameError small");
  const emailErrorText = document.querySelector("#emailError small");
  const githubErrorText = document.querySelector("#githubError small");
  const avatarErrorText = document.querySelector("#avatarError small");

  const nameErrorIcon = document.querySelector("#nameError img");
  const emailErrorIcon = document.querySelector("#emailError img");
  const githubErrorIcon = document.querySelector("#githubError img");

  [nameInput, emailInput, githubInput].forEach(input => input.classList.remove('error-border'));
  uploadBox.classList.remove("error-border");

  nameErrorText.textContent = "";
  emailErrorText.textContent = "";
  githubErrorText.textContent = "";

  nameErrorIcon.style.display = "none";
  emailErrorIcon.style.display = "none";
  githubErrorIcon.style.display = "none";

  avatarErrorText.textContent = "Upload your photo (JPG or PNG, max size: 500KB).";
  avatarErrorText.style.color = "hsl(0, 0%, 100%)";

  let hasError = false;

  if (!name) {
    nameInput.classList.add('error-border');
    nameErrorText.textContent = "Please enter your full name.";
    nameErrorIcon.style.display = "inline";
    hasError = true;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    emailInput.classList.add('error-border');
    emailErrorText.textContent = "Please enter your email address.";
    emailErrorIcon.style.display = "inline";
    hasError = true;
  } else if (!emailPattern.test(email)) {
    emailInput.classList.add('error-border');
    emailErrorText.textContent = "Please enter a valid email address.";
    emailErrorIcon.style.display = "inline";
    hasError = true;
  }

  if (!github) {
    githubInput.classList.add('error-border');
    githubErrorText.textContent = "Please enter your GitHub username.";
    githubErrorIcon.style.display = "inline";
    hasError = true;
  }

  if (!avatar) {
    uploadBox.classList.add("error-border");
    avatarErrorText.textContent = "Please upload your photo.";
    avatarErrorText.style.color = "hsl(7, 71%, 60%)";
    hasError = true;
  } else if (avatar.size > 500 * 1024) {
    uploadBox.classList.add("error-border");
    avatarErrorText.textContent = "File too large. Please upload under 500KB.";
    avatarErrorText.style.color = "hsl(7, 71%, 60%)";
    return;
  } else {
    
    avatarErrorText.textContent = "Upload your photo (JPG or PNG, max size: 500KB).";
    avatarErrorText.style.color = "hsl(0, 0%, 100%)";
  }

  if (hasError) {
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
  sessionStorage.setItem('avatar', e.target.result);

    const query = new URLSearchParams({
      name,
      email,
      github: github.replace(/^@/, '')
    });

    window.location.href = `ticket.html?${query.toString()}`;
  };

  reader.readAsDataURL(avatar);
}

const avatarInput = document.getElementById('avatarInput');
const avatarPreview = document.getElementById('avatarPreview');
const avatarImage = document.getElementById('avatarImage');
const uploadText = document.getElementById('uploadText');
const changeImageBtn = document.getElementById('changeImageBtn');
const removeImageBtn = document.getElementById('removeImageBtn');

avatarInput.addEventListener('change', function () {
  const file = avatarInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      avatarImage.src = e.target.result;
      avatarPreview.style.display = 'block';
      uploadText.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }
});

changeImageBtn.addEventListener('click', function () {
  avatarInput.click();
});

removeImageBtn.addEventListener('click', function () {
  avatarInput.value = '';
  avatarImage.src = '';
  avatarPreview.style.display = 'none';
  uploadText.style.display = 'inline';
});
