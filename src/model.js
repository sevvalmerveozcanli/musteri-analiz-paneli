// Python scikit-learn karar agaci modeli
export function tahminEt(ay, fatura, sikayet, taahhut) {
  const x = [ay, fatura, sikayet, taahhut];
  if (x[0] <= Number(15.5)) {
    if (x[1] <= Number(779.0)) {
      if (x[3] <= Number(0.5)) {
        return 1;
      } else {
        return 0;
      }
    } else {
      if (x[0] <= Number(7.5)) {
        return 1;
      } else {
        return 1;
      }
    }
  } else {
    if (x[2] <= Number(4.5)) {
      if (x[0] <= Number(42.5)) {
        return 0;
      } else {
        return 0;
      }
    } else {
      if (x[3] <= Number(0.5)) {
        return 1;
      } else {
        return 0;
      }
    }
  }
}
