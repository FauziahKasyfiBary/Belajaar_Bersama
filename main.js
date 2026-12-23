(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const waLink = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

  // Tautan WhatsApp, email, Instagram
  $$(".js-wa").forEach((a) => {
    a.href = waLink(a.dataset.msg || "Halo");
    a.target = "_blank";
    a.rel = "noopener";
  });
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  $$(".js-email").forEach((a) => (SITE.email ? (a.href = "mailto:" + SITE.email) : a.remove()));
  $$(".js-ig").forEach((a) => (SITE.instagram ? (a.href = SITE.instagram) : a.remove()));

  // Harga
  $$("[data-harga]").forEach((el) => {
    const h = (SITE.harga || {})[el.dataset.harga];
    if (h) el.textContent = h;
  });

  // Mentor tambahan
  const mBox = $("#mentors");
  if (mBox && SITE.mentor && SITE.mentor.length) {
    mBox.insertAdjacentHTML("beforeend", SITE.mentor.map((m) => {
      const links = [["Google Scholar", m.scholar], ["SINTA", m.sinta], ["Scopus", m.scopus]]
        .filter((l) => l[1]).map((l) => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${l[0]}</a>`).join("");
      return `<article class="mentor"><div class="avatar">${esc((m.nama || "?").replace(/^(Prof\.|Dr\.|Ir\.)\s*/g, "").charAt(0))}</div>
        <h3>${esc(m.nama)}</h3><p class="role">${esc(m.peran || "Mentor")}</p>${m.keterangan ? `<p>${esc(m.keterangan)}</p>` : ""}<div class="links">${links}</div></article>`;
    }).join(""));
  }

  // Karya peserta & testimoni
  const karya = SITE.karya || [], testi = SITE.testimoni || [];
  if (karya.length || testi.length) {
    $("#karya").hidden = false;
    if (karya.length) {
      $("#blok-karya").hidden = false;
      $("#pubs").innerHTML = karya.map((k) => `<li><b>${esc(k.judul)}</b><span>${esc(k.jurnal)}${k.peringkat ? " · " + esc(k.peringkat) : ""}${k.doi ? ` · <a href="${esc(k.doi)}" target="_blank" rel="noopener">DOI</a>` : ""}</span></li>`).join("");
    }
    if (testi.length) {
      $("#blok-testi").hidden = false;
      $("#testi").innerHTML = testi.map((t) => `<blockquote class="quote"><p>${esc(t.teks)}</p><cite>${esc(t.nama)}${t.instansi ? ", " + esc(t.instansi) : ""}</cite></blockquote>`).join("");
    }
    if (!karya.length || !testi.length) $("#karya .two-col").style.gridTemplateColumns = "1fr";
  }
  $$(".js-alamat").forEach((s) => (s.textContent = SITE.alamat));
  if ($("#yr")) $("#yr").textContent = new Date().getFullYear();

  // Menu mobile
  const burger = $(".burger"), menu = $(".menu");
  if (burger) {
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
    });
    $$(".menu a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("open")));
  }

  // Angka capaian (disembunyikan bila belum diisi)
  const stats = $("#capaian");
  if (stats) {
    const isi = SITE.capaian.filter((c) => c.angka !== null && c.angka !== "");
    if (isi.length) {
      $(".stats-grid", stats).innerHTML = isi
        .map((c) => `<div><b data-n="${c.angka}">0</b><span>${c.label}</span></div>`)
        .join("");
      stats.hidden = false;
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          $$("b[data-n]", e.target).forEach((b) => {
            const n = +b.dataset.n, t0 = performance.now();
            const step = (t) => {
              const p = Math.min((t - t0) / 1200, 1);
              b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString("id-ID") + (p === 1 ? "+" : "");
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
          io.disconnect();
        });
      }, { threshold: 0.4 });
      io.observe(stats);
    }
  }

  // Filter program
  $$(".chip").forEach((c) =>
    c.addEventListener("click", () => {
      $$(".chip").forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      const f = c.dataset.f;
      $$(".card").forEach((card) => {
        card.hidden = f !== "semua" && !card.dataset.level.split(" ").includes(f);
      });
    })
  );

  // Jadwal + hitung mundur
  const sch = $("#schedule");
  if (sch) {
    const fmt = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" });
    const list = SITE.jadwal
      .map((j) => ({ ...j, t: new Date(j.tanggal) }))
      .filter((j) => j.t > new Date())
      .sort((a, b) => a.t - b.t);
    if (!list.length) {
      sch.innerHTML = `<p class="muted">Jadwal berikutnya segera diumumkan. <a class="js-wa2" href="${waLink("Halo, kapan jadwal kelas berikutnya?")}" target="_blank" rel="noopener">Tanyakan via WhatsApp</a>.</p>`;
    } else {
      sch.innerHTML = list
        .map((j, i) => {
          const sisa = Math.max(j.kuota - j.terisi, 0);
          return `<article class="slot">
            <div class="date"><b>${j.t.toLocaleDateString("id-ID", { day: "2-digit", timeZone: "Asia/Jakarta" })}</b><span>${j.t.toLocaleDateString("id-ID", { month: "short", timeZone: "Asia/Jakarta" })}</span></div>
            <div class="info"><h3>${j.program}</h3><p>${fmt.format(j.t)} WIB · ${j.mode}</p>
              <div class="bar"><i style="width:${(j.terisi / j.kuota) * 100}%"></i></div>
              <small>${sisa > 0 ? `Sisa ${sisa} dari ${j.kuota} kursi` : "Kuota penuh"}</small></div>
            <div class="cd" data-t="${j.t.getTime()}"></div>
            <a class="btn btn-sm" href="daftar.html?program=${encodeURIComponent(j.program)}">Daftar</a>
          </article>`;
        })
        .join("");
      const tick = () => {
        $$(".cd", sch).forEach((el) => {
          let s = Math.max(0, Math.floor((+el.dataset.t - Date.now()) / 1000));
          const d = Math.floor(s / 86400); s %= 86400;
          const h = Math.floor(s / 3600); s %= 3600;
          const m = Math.floor(s / 60);
          el.innerHTML = `<span><b>${d}</b>hari</span><span><b>${h}</b>jam</span><span><b>${m}</b>menit</span>`;
        });
      };
      tick();
      setInterval(tick, 30000);
    }
  }

  // Cek jurnal predator
  const pf = $("#predator");
  if (pf) {
    pf.addEventListener("change", () => {
      const n = $$("input:checked", pf).length, v = $("#verdict");
      v.className = "verdict" + (n >= 3 ? " bad" : n >= 1 ? " warn" : "");
      v.textContent =
        n === 0 ? "Belum ada tanda yang dicentang."
        : n <= 2 ? `${n} tanda ditemukan. Periksa lebih teliti: cek indeks resminya di SINTA/Scopus.`
        : `${n} tanda ditemukan. Sangat berisiko; sebaiknya cari jurnal lain.`;
    });
  }

  // Direktori jurnal: kode bidang SCImago dan padanan subject area SINTA
  const BIDANG = [
    ["1700", "Ilmu Komputer & Informatika", "Science, Engineering"],
    ["2200", "Teknik", "Engineering"],
    ["2100", "Energi & Teknik Elektro Daya", "Engineering"],
    ["2600", "Matematika & Statistika", "Science"],
    ["1800", "Ilmu Keputusan & Riset Operasi", "Science, Economy"],
    ["1400", "Bisnis, Manajemen & Akuntansi", "Economy"],
    ["2000", "Ekonomi, Ekonometrika & Keuangan", "Economy"],
    ["3300", "Ilmu Sosial, Hukum & Pendidikan", "Social, Education"],
    ["3200", "Psikologi", "Social, Health"],
    ["1200", "Seni & Humaniora (bahasa, sejarah, agama)", "Humanities, Religion, Art"],
    ["2700", "Kedokteran", "Health"],
    ["2900", "Keperawatan", "Health"],
    ["3600", "Profesi Kesehatan & Kesehatan Masyarakat", "Health"],
    ["3000", "Farmasi & Farmakologi", "Health, Science"],
    ["3500", "Kedokteran Gigi", "Health"],
    ["3400", "Kedokteran Hewan", "Health, Agriculture"],
    ["2400", "Imunologi & Mikrobiologi", "Science, Health"],
    ["2800", "Neurosains", "Health, Science"],
    ["1300", "Biokimia, Genetika & Biologi Molekuler", "Science"],
    ["1100", "Pertanian, Kehutanan & Biologi", "Agriculture, Science"],
    ["2300", "Ilmu Lingkungan", "Science, Engineering"],
    ["1900", "Ilmu Kebumian & Planet", "Science"],
    ["1600", "Kimia", "Science"],
    ["1500", "Teknik Kimia", "Engineering"],
    ["2500", "Ilmu Material", "Engineering, Science"],
    ["3100", "Fisika & Astronomi", "Science"],
    ["1000", "Multidisiplin", "semua subject area yang relevan"],
  ];
  const sel = $("#bidang");
  if (sel) {
    sel.innerHTML = BIDANG.map((b, i) => `<option value="${i}">${b[1]}</option>`).join("");
    const sjr = (q) => `https://www.scimagojr.com/journalrank.php?type=j&${q}`;
    const show = () => {
      const [kode, nama, sinta] = BIDANG[+sel.value];
      $("#dir-scopus-title").textContent = `Scopus: ${nama}`;
      $("#dir-sinta-title").textContent = `SINTA: ${nama}`;
      $("#dir-sinta-area").textContent = sinta;
      $("#dir-scopus").innerHTML =
        `<a href="${sjr("area=" + kode)}" target="_blank" rel="noopener">Semua jurnal Q1–Q4 bidang ini</a>` +
        `<a href="${sjr("area=" + kode + "&country=ID")}" target="_blank" rel="noopener">Terbitan Indonesia</a>`;
      $("#dir-sinta").innerHTML =
        `<a href="https://sinta.kemdiktisaintek.go.id/journals" target="_blank" rel="noopener">Buka daftar jurnal SINTA</a>` +
        `<a href="https://garuda.kemdiktisaintek.go.id/" target="_blank" rel="noopener">Garuda (portal jurnal nasional)</a>`;
    };
    sel.addEventListener("change", show);
    show();
  }

  // Halaman artikel: daftar kartu, filter kategori, unduh PDF
  const posts = $$(".post");
  const list = $("#art-list");
  if (posts.length && list) {
    const label = { metodologi: "Metodologi Penelitian", tahapan: "Tahapan Menulis Artikel", jurnal: "Jurnal Bereputasi", pemula: "Untuk Pemula" };
    list.innerHTML = posts.map((p) => `<a class="art-card" href="#${p.id}" data-k="${p.dataset.k}">
        <span class="tag">${label[p.dataset.k]}</span>
        <h3>${p.querySelector("h2").textContent}</h3>
        <p>${p.querySelector(".post-lead").textContent}</p>
        <small>${p.dataset.min} menit baca →</small></a>`).join("");
    posts.forEach((p) => {
      p.insertAdjacentHTML("beforeend", `<div class="post-tools"><button class="btn btn-sm js-pdf" type="button">Unduh PDF</button><a href="#top" class="btn btn-sm btn-ghost">Kembali ke daftar artikel</a></div>`);
      p.insertAdjacentHTML("afterbegin", `<p class="post-meta">${p.dataset.min} menit baca · Tim Mentor Belajar Bersama, Publish Bersama</p>`);
    });
    $$(".js-pdf").forEach((b) => b.addEventListener("click", () => {
      const p = b.closest(".post");
      document.body.classList.add("print-one");
      p.classList.add("print-target");
      const old = document.title;
      document.title = p.querySelector("h2").textContent + " - Belajar Bersama Publish Bersama";
      const done = () => {
        document.body.classList.remove("print-one");
        p.classList.remove("print-target");
        document.title = old;
        window.removeEventListener("afterprint", done);
      };
      window.addEventListener("afterprint", done);
      window.print();
    }));
    $$("#art-filter .chip").forEach((c) => c.addEventListener("click", () => {
      $$("#art-filter .chip").forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      const k = c.dataset.k;
      $$(".art-card, .post").forEach((el) => (el.hidden = k !== "semua" && el.dataset.k !== k));
    }));
  }

  // Formulir pendaftaran → WhatsApp
  const form = $("#daftar");
  if (form) {
    const p = new URLSearchParams(location.search).get("program");
    if (p) {
      const sel = form.program;
      const opt = [...sel.options].find((o) => o.value === p);
      if (opt) sel.value = opt.value;
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = $("#err");
      if (!form.checkValidity()) {
        err.textContent = "Mohon lengkapi kolom yang wajib diisi dan centang pernyataan persetujuan.";
        form.reportValidity();
        return;
      }
      err.textContent = "";
      const d = Object.fromEntries(new FormData(form));
      const msg =
`Halo Admin Belajar Bersama Publish Bersama, saya ingin mendaftar:

Nama: ${d.nama}
WhatsApp: ${d.wa}
Email: ${d.email}
Institusi: ${d.institusi}
Status: ${d.status}
Bidang: ${d.bidang || "-"}
Program: ${d.program}
Tahap naskah: ${d.tahap}
Catatan: ${d.catatan || "-"}`;
      window.open(waLink(msg), "_blank", "noopener");
    });
  }
})();
