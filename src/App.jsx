import { useState, useEffect } from 'react'
import { tahminEt } from './model'
import './App.css'

function App() {
  const [form, setForm] = useState({
    ay: '',
    fatura: '',
    sikayet: '',
    taahhut: '1'
  })

  const [sonuc, setSonuc] = useState(null)

  const [gecmis, setGecmis] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('musteriAnalizleri') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(
      'musteriAnalizleri',
      JSON.stringify(gecmis)
    )
  }, [gecmis])

  const riskli = gecmis.filter(item => item.risk === 1).length
  const devam = gecmis.length - riskli

  function girdiDegistir(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function analizYap(e) {
    e.preventDefault()

    const ay = Number(form.ay)
    const fatura = Number(form.fatura)
    const sikayet = Number(form.sikayet)
    const taahhut = Number(form.taahhut)

    const risk = tahminEt(ay, fatura, sikayet, taahhut)

    const analiz = {
      id: crypto.randomUUID(),
      ay,
      fatura,
      sikayet,
      taahhut,
      risk,
      tarih: new Date().toLocaleString('tr-TR')
    }

    setSonuc(analiz)
    setGecmis(eski => [analiz, ...eski])
  }

  function kayitSil(id) {
    setGecmis(eski => eski.filter(item => item.id !== id))
  }

  function gecmisiTemizle() {
    if (window.confirm('Tüm analiz geçmişi silinsin mi?')) {
      setGecmis([])
      setSonuc(null)
    }
  }

  return (
    <div className="app">

      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">AI</div>
          <div>
            <h2>ChurnAI</h2>
            <p>Akıllı Müşteri Analiz Paneli</p>
          </div>
        </div>
        <span className="model-status">
          ● Karar Ağacı Modeli
        </span>
      </header>

      <main className="container">

        <section className="welcome">
          <span className="eyebrow">
            YAPAY ZEKA DESTEKLİ ANALİZ
          </span>
          <h1>Müşteri Kaybı Tahmin Sistemi</h1>
          <p>
            Müşteri bilgilerini analiz edin,
            abonelik iptal riskini tahmin edin.
          </p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Toplam analiz</span>
            <strong>{gecmis.length}</strong>
            <small>Gerçekleştirilen tahminler</small>
          </div>

          <div className="stat-card risk-card">
            <span>İptal riski</span>
            <strong>{riskli}</strong>
            <small>Riskli müşteri tahminleri</small>
          </div>

          <div className="stat-card success-card">
            <span>Aboneliğe devam</span>
            <strong>{devam}</strong>
            <small>Olumlu müşteri tahminleri</small>
          </div>
        </section>

        <section className="analysis-grid">

          <div className="panel">
            <h2>Yeni müşteri analizi</h2>
            <p className="muted">
              Tahmin oluşturmak için bilgileri girin.
            </p>

            <form onSubmit={analizYap}>

              <label htmlFor="ay">Abonelik süresi (ay)</label>
              <input
                id="ay"
                name="ay"
                type="number"
                min="1"
                step="1"
                placeholder="Örn. 12"
                value={form.ay}
                onChange={girdiDegistir}
                required
              />

              <label htmlFor="fatura">Aylık fatura (TL)</label>
              <input
                id="fatura"
                name="fatura"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Örn. 750"
                value={form.fatura}
                onChange={girdiDegistir}
                required
              />

              <label htmlFor="sikayet">Şikâyet sayısı</label>
              <input
                id="sikayet"
                name="sikayet"
                type="number"
                min="0"
                step="1"
                placeholder="Örn. 3"
                value={form.sikayet}
                onChange={girdiDegistir}
                required
              />

              <label htmlFor="taahhut">Taahhüt durumu</label>
              <select
                id="taahhut"
                name="taahhut"
                value={form.taahhut}
                onChange={girdiDegistir}
              >
                <option value="1">Taahhüt var</option>
                <option value="0">Taahhüt yok</option>
              </select>

              <button className="primary-button" type="submit">
                ✦ Tahmin oluştur
              </button>

            </form>
          </div>

          <div className="panel">
            <h2>Analiz sonucu</h2>
            <p className="muted">
              Makine öğrenmesi modeli tahmini
            </p>

            {sonuc ? (
              <div className={
                sonuc.risk ? 'result risk' : 'result success'
              }>
                <div className="result-icon">
                  {sonuc.risk ? '!' : '✓'}
                </div>
                <h2>
                  {sonuc.risk
                    ? 'İptal riski'
                    : 'Aboneliğe devam'}
                </h2>
                <p>
                  {sonuc.risk
                    ? 'Model, müşterinin aboneliğini iptal edebileceğini tahmin ediyor.'
                    : 'Model, müşterinin aboneliğine devam edeceğini tahmin ediyor.'}
                </p>
              </div>
            ) : (
              <div className="empty-result">
                <span>◎</span>
                <h3>Analiz bekleniyor</h3>
                <p>Müşteri bilgilerini girerek tahmin oluşturun.</p>
              </div>
            )}

            <div className="model-info">
              <div className="accuracy-heading">
                <span>Model test doğruluğu</span>
                <strong>%70,7</strong>
              </div>
              <div className="progress">
                <div className="progress-fill"></div>
              </div>
              <p>Decision Tree Classifier</p>
              <small>
                Sentetik veri seti · 297 temiz kayıt
              </small>
            </div>
          </div>

        </section>

        <section className="panel history">

          <div className="section-heading">
            <div>
              <h2>Geçmiş müşteri analizleri</h2>
              <p className="muted">
                Kayıtlar tarayıcınızda saklanır.
              </p>
            </div>

            <button
              className="delete-button"
              onClick={gecmisiTemizle}
              disabled={!gecmis.length}
            >
              Geçmişi temizle
            </button>
          </div>

          {gecmis.length === 0 ? (
            <div className="empty-history">
              Henüz müşteri analizi yapılmadı.
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Abonelik</th>
                    <th>Fatura</th>
                    <th>Şikâyet</th>
                    <th>Taahhüt</th>
                    <th>Sonuç</th>
                    <th>Tarih</th>
                    <th>İşlem</th>
                  </tr>
                </thead>
                <tbody>
                  {gecmis.map(item => (
                    <tr key={item.id}>
                      <td>{item.ay} ay</td>
                      <td>{item.fatura} TL</td>
                      <td>{item.sikayet}</td>
                      <td>{item.taahhut ? 'Var' : 'Yok'}</td>
                      <td>
                        <span className={
                          item.risk
                            ? 'badge badge-risk'
                            : 'badge badge-success'
                        }>
                          {item.risk ? 'İptal riski' : 'Devam'}
                        </span>
                      </td>
                      <td>{item.tarih}</td>
                      <td>
                        <button
                          className="delete-button"
                          onClick={() => kayitSil(item.id)}
                        >
                          Sil
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </section>

        <div className="notice">
          <strong>Proje hakkında</strong>
          <p>
            Bu uygulama React, Vite ve makine öğrenmesi
            teknolojileri kullanılarak eğitim amacıyla
            geliştirilmiştir. Model sentetik verilerle
            eğitilmiştir. Tahminler gerçek müşteri
            davranışlarını garanti etmez.
          </p>
        </div>

      </main>

      <footer>
        ChurnAI © 2026 | Yapay Zeka Destekli Web Geliştirme Projesi
      </footer>

    </div>
  )
}

export default App
