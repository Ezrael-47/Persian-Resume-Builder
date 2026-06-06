const themes = [
    {p:"#1e40af", s:"#3b82f6"}, {p:"#166534", s:"#4ade80"}, {p:"#7c3aed", s:"#a78bfa"},
    {p:"#b45309", s:"#fbbf24"}, {p:"#9f1239", s:"#f472b6"}, {p:"#4338ca", s:"#6366f1"},
    {p:"#c026d3", s:"#e879f9"}, {p:"#15803d", s:"#4ade80"}, {p:"#dc2626", s:"#f87171"},
    {p:"#0f766e", s:"#14b8a6"}, {p:"#334155", s:"#64748b"}, {p:"#854d0e", s:"#eab308"}
];

let zoomLevel = 100;
let photoShape = 'circle';

let experiences = [{position:"مهندس نرم‌افزار ارشد", company:"شرکت فناوری نوین", date:"۱۴۰۲ - اکنون", desc:"رهبری تیم توسعه وب"}];
let educations = [{degree:"کارشناسی ارشد مهندسی کامپیوتر", university:"دانشگاه تهران", date:"۱۳۹۹-۱۴۰۱", gpa:"۱۷.۸"}];
let skills = [{name:"JavaScript / TypeScript", percent:95}, {name:"Python", percent:85}];
let languages = [{name:"فارسی", level:"Native"}, {name:"انگلیسی", level:"Professional"}];

function setTheme(i) {
    const t = themes[i];
    document.documentElement.style.setProperty('--primary', t.p);
    document.documentElement.style.setProperty('--secondary', t.s);
    document.getElementById('resume-header').style.background = `linear-gradient(135deg, ${t.p}, ${t.s})`;
    updatePreview();
}

function setPhotoShape(shape) {
    photoShape = shape;
    document.querySelectorAll('.shape-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`shape-${shape}`).classList.add('active');
    document.getElementById('photo-wrapper').className = `photo-wrapper ${shape}`;
}

function updateZoom() {
    document.getElementById('resume').style.transform = `scale(${zoomLevel / 100})`;
    document.getElementById('zoom-level').textContent = `${zoomLevel}%`;
}

function zoomIn() { if(zoomLevel < 180){ zoomLevel += 10; updateZoom(); }}
function zoomOut() { if(zoomLevel > 40){ zoomLevel -= 10; updateZoom(); }}
function resetZoom() { zoomLevel = 100; updateZoom(); }


function renderDynamicSections() {
   
    let expHTML = '';
    experiences.forEach((exp, i) => {
        expHTML += `
            <div class="dynamic-item">
                <input type="text" value="${exp.position}" placeholder="سمت شغلی" onchange="experiences[${i}].position=this.value; updatePreview()">
                <input type="text" value="${exp.company}" placeholder="نام شرکت" onchange="experiences[${i}].company=this.value; updatePreview()">
                <input type="text" value="${exp.date}" placeholder="تاریخ" onchange="experiences[${i}].date=this.value; updatePreview()">
                <textarea placeholder="توضیحات" onchange="experiences[${i}].desc=this.value; updatePreview()">${exp.desc || ''}</textarea>
                <button onclick="deleteItem('experiences', ${i})" class="delete-btn">حذف</button>
            </div>`;
    });
    document.getElementById('experiences-container').innerHTML = expHTML;

   
    let eduHTML = '';
    educations.forEach((edu, i) => {
        eduHTML += `
            <div class="dynamic-item">
                <input type="text" value="${edu.degree}" placeholder="مدرک" onchange="educations[${i}].degree=this.value; updatePreview()">
                <input type="text" value="${edu.university}" placeholder="دانشگاه" onchange="educations[${i}].university=this.value; updatePreview()">
                <input type="text" value="${edu.date}" placeholder="تاریخ" onchange="educations[${i}].date=this.value; updatePreview()">
                <input type="text" value="${edu.gpa}" placeholder="معدل" onchange="educations[${i}].gpa=this.value; updatePreview()">
                <button onclick="deleteItem('educations', ${i})" class="delete-btn">حذف</button>
            </div>`;
    });
    document.getElementById('educations-container').innerHTML = eduHTML;

    
    let skillHTML = '';
    skills.forEach((skill, i) => {
        skillHTML += `
            <div class="dynamic-item">
                <input type="text" value="${skill.name}" placeholder="نام مهارت" onchange="skills[${i}].name=this.value; updatePreview()">
                <input type="number" value="${skill.percent}" min="0" max="100" onchange="skills[${i}].percent=parseInt(this.value); updatePreview()">
                <button onclick="deleteItem('skills', ${i})" class="delete-btn">حذف</button>
            </div>`;
    });
    document.getElementById('skills-container').innerHTML = skillHTML;

    
    let langHTML = '';
    languages.forEach((lang, i) => {
        langHTML += `
            <div class="dynamic-item">
                <input type="text" value="${lang.name}" placeholder="نام زبان" onchange="languages[${i}].name=this.value; updatePreview()">
                <select onchange="languages[${i}].level=this.value; updatePreview()">
                    <option value="Native" ${lang.level==='Native'?'selected':''}>Native</option>
                    <option value="Professional" ${lang.level==='Professional'?'selected':''}>Professional</option>
                    <option value="Intermediate" ${lang.level==='Intermediate'?'selected':''}>Intermediate</option>
                    <option value="Beginner" ${lang.level==='Beginner'?'selected':''}>Beginner</option>
                </select>
                <button onclick="deleteItem('languages', ${i})" class="delete-btn">حذف</button>
            </div>`;
    });
    document.getElementById('languages-container').innerHTML = langHTML;
}

function deleteItem(type, index) {
    if (type === 'experiences') experiences.splice(index, 1);
    if (type === 'educations') educations.splice(index, 1);
    if (type === 'skills') skills.splice(index, 1);
    if (type === 'languages') languages.splice(index, 1);
    renderDynamicSections();
    updatePreview();
}

function addExperience() {
    experiences.push({position:"", company:"", date:"", desc:""});
    renderDynamicSections();
    updatePreview();
}
function addEducation() {
    educations.push({degree:"", university:"", date:"", gpa:""});
    renderDynamicSections();
    updatePreview();
}
function addSkill() {
    skills.push({name:"", percent:70});
    renderDynamicSections();
    updatePreview();
}
function addLanguage() {
    languages.push({name:"", level:"Intermediate"});
    renderDynamicSections();
    updatePreview();
}

function updatePreview() {
  
    document.getElementById('preview-name').textContent = document.getElementById('full-name').value || "نام شما";
    document.getElementById('preview-title').textContent = document.getElementById('job-title').value;
    document.getElementById('preview-specialty').textContent = document.getElementById('specialty').value;
    document.getElementById('preview-about').textContent = document.getElementById('about').value;

  
    let contact = `<span><i class="fas fa-phone"></i> ${document.getElementById('phone').value}</span>
                   <span><i class="fas fa-envelope"></i> ${document.getElementById('email').value}</span>
                   <span><i class="fas fa-map-marker-alt"></i> ${document.getElementById('address').value}</span>`;
    if (document.getElementById('linkedin').value.trim()) contact += `<span><i class="fab fa-linkedin"></i> ${document.getElementById('linkedin').value}</span>`;
    if (document.getElementById('github').value.trim()) contact += `<span><i class="fab fa-github"></i> ${document.getElementById('github').value}</span>`;
    document.getElementById('preview-contact').innerHTML = contact;

   
    document.getElementById('preview-experiences').innerHTML = experiences.map(e => `
        <div style="margin-bottom:1.4rem"><strong>${e.position}</strong><br>${e.company} • ${e.date}<br><small>${e.desc}</small></div>`).join('');

    document.getElementById('preview-educations').innerHTML = educations.map(e => `
        <div style="margin-bottom:1.4rem"><strong>${e.degree}</strong><br>${e.university}<br>${e.date} — معدل ${e.gpa}</div>`).join('');

    document.getElementById('preview-skills').innerHTML = skills.map(s => `
        <div class="skill-item">
            <div class="skill-name"><span>${s.name}</span><span>${s.percent}%</span></div>
            <div class="progress-bar"><div class="progress" style="width:${s.percent}%"></div></div>
        </div>`).join('');

    document.getElementById('preview-languages').innerHTML = languages.map(l => `
        <div class="skill-item"><span>${l.name}</span><span>${l.level}</span></div>`).join('');
}


document.getElementById('photo-upload').addEventListener('change', e => {
    if(e.target.files[0]){
        const reader = new FileReader();
        reader.onload = ev => document.getElementById('preview-photo').src = ev.target.result;
        reader.readAsDataURL(e.target.files[0]);
    }
});

async function downloadPDF() { 
    const resume = document.getElementById('resume');
    const original = resume.style.transform;
    resume.style.transform = 'scale(1)';
    try {
        const canvas = await html2canvas(resume, {scale:2.8, useCORS:true, backgroundColor:"#fff"});
        const {jsPDF} = window.jspdf;
        const pdf = new jsPDF('p','mm','a4');
        const data = canvas.toDataURL('image/jpeg', 0.95);
        pdf.addImage(data, 'JPEG', 0, 0, pdf.internal.pageSize.getWidth(), 0);
        pdf.save(`resume-${document.getElementById('full-name').value || 'professional'}.pdf`);
    } catch(err){ alert("خطا در ساخت PDF"); }
    resume.style.transform = original;
};


window.onload = () => {
    const th = themes.map((_,i) => `<div class="theme-swatch" style="background:linear-gradient(135deg,${themes[i].p},${themes[i].s})" onclick="setTheme(${i})"></div>`).join('');
    document.getElementById('themes-container').innerHTML = th;

    setTheme(0);
    renderDynamicSections();
    updatePreview();
    updateZoom();
};