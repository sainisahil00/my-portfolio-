// Initialize Lucide icons
lucide.createIcons();

// Ambient Glow Tracker
const ambientGlow = document.getElementById('ambientGlow');
window.addEventListener('mousemove', (e) => {
  if (ambientGlow) {
    ambientGlow.style.left = `${e.clientX}px`;
    ambientGlow.style.top = `${e.clientY + window.scrollY}px`;
  }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// Scroll Reveals
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => {
  observer.observe(el);
});

// Copy to clipboard helper
function copyToClipboard(text, message) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showToast(message || 'Copied to clipboard');
  } catch (err) {
    showToast('Failed to copy');
  }
  document.body.removeChild(textarea);
}

// Toast notification display
function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  toastMsg.innerText = msg;
  toast.classList.remove('opacity-0', 'translate-y-16', 'pointer-events-none');
  toast.classList.add('opacity-100', 'translate-y-0');

  setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-16', 'pointer-events-none');
  }, 2800);
}

// Contact Form Handler
function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('senderName').value;
  const email = document.getElementById('senderEmail').value;
  const subject = document.getElementById('senderSubject').value;
  const msg = document.getElementById('senderMessage').value;

  showToast(`Opening client for ${name}...`);
  
  const mailtoUrl = `mailto:sahilsaini0814@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("From: " + name + " (" + email + ")\n\n" + msg)}`;
  setTimeout(() => {
    window.location.href = mailtoUrl;
  }, 700);
}

// Project Modals Data
const projectData = {
  'aws-infra': {
    title: 'AWS Cloud Infrastructure Lab',
    category: 'AWS Compute & Secure Storage',
    summary: 'A resilient, isolated cloud environment established using Amazon Web Services best practices.',
    specs: [
      'EC2 instances provisioned in isolated subnets with custom keypairs',
      'IAM Roles configured under the principle of least privilege, preventing over-permissive wildcard actions',
      'S3 bucket policies strictly disabling public reads and enforcing server-side encryption',
      'Security Groups granularly binding ingress to standard SSH and web ports'
    ],
    takeaways: 'Mastered the configuration of secure cloud primitives and understanding how cloud-native access control protects enterprise compute assets.'
  },
  'aws-net': {
    title: 'AWS Networking Lab',
    category: 'VPC Architecture & Routing',
    summary: 'A multi-tier virtual private network engineered from foundational CIDR blocks.',
    specs: [
      'VPC block 10.0.0.0/16 partitioned across public and private subnets',
      'Internet Gateway attached to allow external reachability for front-tier resources',
      'NAT Gateway strategically positioned in the public subnet to grant private instances secure egress updates',
      'Route Tables and Network Access Control Lists (NACL) fine-tuned for bidirectional boundary defense'
    ],
    takeaways: 'Gained comprehensive understanding of packet flow, address translation, route tables, and subnet isolation in AWS.'
  },
  'linux-lab': {
    title: 'Linux Cloud Administration Lab',
    category: 'Operating System & Shell',
    summary: 'Deep-dive server administration and environment hardening using Linux command-line utilities.',
    specs: [
      'User and group management utilizing `useradd`, `usermod`, and POSIX octal file permissions (`chmod`, `chown`)',
      'Process monitoring and signals using `ps aux`, `top`, `htop`, and daemon controls with `systemctl`',
      'Memory, disk, and inode analysis using `free -h`, `df -h`, and `du -sh`',
      'SSH key configuration, config aliases, and host fingerprint verification'
    ],
    takeaways: 'Developed intuitive confidence in operating headlessly in remote terminal environments.'
  },
  'python-flask': {
    title: 'Python Flask Portfolio',
    category: 'Cloud-Ready Application',
    summary: 'Lightweight web application built with Python Flask and crafted for rapid deployment across cloud virtual instances.',
    specs: [
      'Clean routing and Jinja template inheritance structure',
      'Responsive frontend styling with modern fluid CSS layout',
      'Prepared for deployment behind Nginx and Gunicorn WSGI servers on an Amazon EC2 instance',
      'Organized Git repository structure adhering to Python packaging standards'
    ],
    takeaways: 'Practiced bridging the application layer with cloud hosting infrastructure.'
  }
};

function openProjectModal(id) {
  const p = projectData[id];
  if (!p) return;

  const modal = document.getElementById('projectModal');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div class="border-b border-charcoal-900/10 pb-4">
      <span class="text-[11px] font-mono uppercase tracking-widest text-gold-600">${p.category}</span>
      <h3 class="font-serif text-3xl text-charcoal-900 mt-1">${p.title}</h3>
      <p class="text-sm text-charcoal-600 mt-2 font-light">${p.summary}</p>
    </div>

    <div>
      <h4 class="text-xs uppercase font-mono tracking-wider text-charcoal-900 mb-3">Key Technical Implementation:</h4>
      <ul class="space-y-2">
        ${p.specs.map(item => `
          <li class="flex items-start space-x-2 text-xs text-charcoal-700">
            <span class="text-gold-500 font-bold">&bull;</span>
            <span>${item}</span>
          </li>
        `).join('')}
      </ul>
    </div>

    <div class="bg-surface p-4 rounded-2xl border border-charcoal-900/5">
      <h4 class="text-[11px] uppercase font-mono tracking-wider text-charcoal-900 mb-1">Key Learning:</h4>
      <p class="text-xs text-charcoal-600 italic font-light">${p.takeaways}</p>
    </div>

    <div class="pt-2">
      <button onclick="closeProjectModal()" class="w-full py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-alabaster bg-charcoal-900 hover:bg-gold-500 transition-colors">
        Close Overview
      </button>
    </div>
  `;

  modal.classList.remove('opacity-0', 'pointer-events-none');
  modal.classList.add('opacity-100');
  document.body.style.overflow = 'hidden';
  lucide.createIcons();
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  modal.classList.remove('opacity-100');
  modal.classList.add('opacity-0', 'pointer-events-none');
  document.body.style.overflow = '';
}

// Interactive Cloud Nodes Canvas
const canvas = document.getElementById('cloudCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = 38;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Node {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1.2;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = '#C5A880';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Node());
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(197, 168, 128, ${0.25 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateCanvas);
  }
  
  animateCanvas();
}