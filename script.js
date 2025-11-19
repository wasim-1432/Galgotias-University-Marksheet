// script.js
// Requires:
// <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>

function generatePDF() {
  const name = document.getElementById("name").value.trim();
  const fathername = document.getElementById("fathername").value.trim();
  const roll = document.getElementById("roll").value.trim();
  const enroll = document.getElementById("enroll").value.trim();
  const course = document.getElementById("course").value.trim();
  const semester = document.getElementById("semester").value.trim();
  const session = document.getElementById("session").value.trim();

  if (!name) { alert("Please enter Student Name"); return; }
  if (!roll) { alert("Please enter Roll Number"); return; }

  const subNames = Array.from(document.querySelectorAll(".sub-name"));
  const theories = Array.from(document.querySelectorAll(".theory"));
  const practicals = Array.from(document.querySelectorAll(".practical"));

  const subjects = [];
  for (let i = 0; i < subNames.length; i++) {
    const sname = subNames[i].value.trim();
    const pr = parseInt(practicals[i].value, 10);
    const th = parseInt(theories[i].value, 10);

    if (!sname && (isNaN(th) || th === 0) && (isNaN(pr) || pr === 0)) continue;

    subjects.push({
      name: sname || `Subject ${i + 1}`,
      practical: isNaN(pr) ? 0 : Math.max(0, Math.min(30, pr)),
      theory: isNaN(th) ? 0 : Math.max(0, Math.min(70, th))
    });
  }

  if (subjects.length === 0) {
    if (!confirm("No subjects entered. Do you still want to generate an empty marksheet?")) return;
  }

  const maxPerSubject = 100;
  let totalObtained = 0;
  subjects.forEach(s => totalObtained += (s.theory + s.practical));

  const maxTotal = subjects.length * maxPerSubject;
  const percentage = maxTotal > 0 ? ((totalObtained / maxTotal) * 100).toFixed(2) : "0.00";
  const result = (parseFloat(percentage) >= 40) ? "PASS" : "FAIL";

  function computeGrade(percent) {
    if (percent >= 85) return "A+";
    if (percent >= 75) return "A";
    if (percent >= 65) return "B+";
    if (percent >= 55) return "B";
    if (percent >= 45) return "C";
    return "F";
  }

  const overallGrade = computeGrade(parseFloat(percentage) || 0);

  // CREATE MARKSHEET DIV
  const sheet = document.createElement("div");
  sheet.id = "generated-marksheet";
  sheet.style.boxSizing = "border-box";
  sheet.style.width = "794px";
  sheet.style.padding = "28px";
  sheet.style.background = "#ffffff";
  sheet.style.fontFamily = "Arial, sans-serif";
  sheet.style.color = "#0b2540";
  sheet.style.border = "10px solid #2b79b6";

  sheet.innerHTML = `
    <div style="border:6px solid #bfe0ff;padding:14px;background:#f8fbff; display:flex; align-items:center; gap:20px;">

  <div style="width:90px;height:90px;background:#fff;display:flex;align-items:center;justify-content:center;border:2px solid #cfe9ff;overflow:hidden;">
    <img src="logogalgotias.jpg" style="width:100%;height:100%;object-fit:contain;" alt="logo">
  </div>

  <div style="flex:1">
    <div style="font-size:32px;font-weight:700;color:blue">Galgotais University</div>
    <div style="font-size:12px;color:black;margin-top:4px">(Established by U.P. State Govt.Act 23 of 2010 & U/S 2(f) of U.G.C. Act 1956)</div>
    <div style="font-size:18.75px;color:black;margin-top:6px"><b>NH - 24,DELHI-HAPUR ROAD , HAPUR(U.P.) INDIA</b></div>
  </div>

</div>


      <div style="text-align:center;">
        <div style="font-size:18px;color:white;background-color:#1e3a8a;padding:4px 25px;display:inline-block;font-weight:bold;letter-spacing:1px;margin-top:6px;">
          STATEMENT OF MARKS
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;padding:12px 0;font-size:14px;">
        <div>
          <div style="padding:10px"><strong>Enrollment No. :</strong> ${escapeHtml(enroll)}</div>
          <div style="padding:10px"><strong>Candidate's Name :</strong> ${escapeHtml(name)}</div>
          <div style="padding:10px"><strong>Father's Name :</strong> ${escapeHtml(fathername)}</div>
          <div style="padding:10px"><strong>Course :</strong> ${escapeHtml(course)}</div>
        </div>

        <div style="text-align:right;">
          <div style="padding:10px"><strong>Roll No. :</strong> ${escapeHtml(roll)}</div>
          <div style="padding:10px"><strong>Year/Semester :</strong> ${escapeHtml(semester)}</div>
          <div style="padding:10px"><strong>Session :</strong> ${escapeHtml(session)}</div>
        </div>
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:6px;">
        <thead>
          <tr>
            <th style="background:#d9eefc;padding:8px;border:1px solid #d7eaf7">Sr. No.</th>
            <th style="background:#d9eefc;padding:8px;border:1px solid #d7eaf7">Subject</th>
            <th style="background:#d9eefc;padding:8px;border:1px solid #d7eaf7">Practical (30)</th>
            <th style="background:#d9eefc;padding:8px;border:1px solid #d7eaf7">Theory (70)</th>
            <th style="background:#d9eefc;padding:8px;border:1px solid #d7eaf7">Total (100)</th>
            <th style="background:#d9eefc;padding:8px;border:1px solid #d7eaf7">Grade</th>
          </tr>
        </thead>
        <tbody>
          ${subjects.map((s, i) => {
            const tot = s.theory + s.practical;
            const grade = computeGrade((tot / 100) * 100);
            return `
              <tr>
                <td style="padding:8px;border:1px solid #eef6fd">${i+1}</td>
                <td style="padding:8px;border:1px solid #eef6fd">${escapeHtml(s.name)}</td>
                <td style="padding:8px;border:1px solid #eef6fd;text-align:center">${s.practical}</td>
                <td style="padding:8px;border:1px solid #eef6fd;text-align:center">${s.theory}</td>
                <td style="padding:8px;border:1px solid #eef6fd;text-align:center">${tot}</td>
                <td style="padding:8px;border:1px solid #eef6fd;text-align:center">${grade}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>

      <div style="display:flex; justify-content:space-between; margin-top:10px; font-size:14px;">

  <!-- LEFT SIDE -->
  <div style="flex:1;">
      <div style="display:flex; gap:6px;padding:10px">
        <strong>Marks Obtained</strong>
        <span>:</span>
        <span>${totalObtained}</span>
      </div>

      <div style="display:flex; gap:6px; margin-top:4px;padding:10px">
        <strong>Max. Marks</strong>
        <span>:</span>
        <span>${maxTotal}</span>
      </div>
  </div>

  <!-- RIGHT SIDE -->
  <div style="flex:1; text-align:right;">
      <div style="display:flex; justify-content:flex-end; gap:6px;padding:10px">
        <strong>Result</strong>
        <span>:</span>
        <span>${result}</span>
      </div>
  </div>
</div>

      <!-- NOTE + ABBREVIATIONS + SIGNATURE SECTION -->
      <div style="margin-top:20px; background:#e6f1ff; padding:12px; border:1px solid #c6def8; font-size:12px; line-height:1.5;">

        <strong>Note:</strong>
        <ol style="padding-left:20px;margin-top:6px;">
          <li>Student must pass in Theory and Practical separately.</li>
          <li>For passing, the candidate is required to obtain 40% in each paper & 50% marks in aggregate.</li>
          <li>Grace Marks: Candidate may be awarded grace marks, however, these marks will not be added to the grand total.</li>
        </ol>

        <strong>Abbreviations:</strong>
        P - Pass &nbsp;&nbsp; F - Fail &nbsp;&nbsp; NC - Not Completed &nbsp;&nbsp;  
        G - Grace Marks &nbsp;&nbsp; A - Absent &nbsp;&nbsp; Q - Qualified &nbsp;&nbsp; NQ - Not Qualified

        <div style="display:flex;justify-content:space-between;margin-top:15px;">

          <div style="text-align:center;">
            <div><strong>Date of Issue:</strong> ${new Date().toLocaleDateString()}</div>
            <img src="checked.jpg" style="width:100px;background:#e3f2ff;padding:4px;border-radius:4px;margin-top:6px;">
            <div>Prepared By</div>
          </div>

          <div style="text-align:center;">
            <img src="checked.jpg" style="width:100px;background:#e3f2ff;padding:4px;border-radius:4px;">
            <div>Checked By</div>
          </div>

          <div style="text-align:center;">
            <img src="signature.png" style="width:120px;background:#e3f2ff;padding:6px;border-radius:4px;">
            <div>Controller of Examinations</div>
          </div>

        </div>
      </div>

      <div style="border-top:1px solid #e1f0fb;margin-top:12px;padding-top:8px;display:flex;justify-content:space-between;font-size:12px;color:#2b6d99;">
        <div>Verified by University</div>
        <div>www.university.edu | Phone: 0123-456789</div>
        <div>Generated on: ${new Date().toLocaleString()}</div>
      </div>

    </div>
  `;

  sheet.style.position = "fixed";
  sheet.style.left = "-2000px";
  sheet.style.top = "20px";
  document.body.appendChild(sheet);

  const scale = 2;
  html2canvas(sheet, {
    scale: scale,
    useCORS: true,
    backgroundColor: "#ffffff"
  }).then(canvas => {
    const imgData = canvas.toDataURL("image/png");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "pt", format: "a4", orientation: "portrait" });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imgRatio = canvas.width / canvas.height;
    let pdfWidth = pageWidth - 40;
    let pdfHeight = pdfWidth / imgRatio;

    if (pdfHeight > pageHeight - 40) {
      pdfHeight = pageHeight - 40;
      pdfWidth = pdfHeight * imgRatio;
    }

    const x = (pageWidth - pdfWidth) / 2;
    pdf.addImage(imgData, "PNG", x, 20, pdfWidth, pdfHeight);

    pdf.save(`${name.replaceAll(" ", "_")}_marksheet.pdf`);
    document.body.removeChild(sheet);
  });

  function escapeHtml(text) {
    if (!text) return "";
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
}
