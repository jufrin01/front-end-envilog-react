function formatNPWP(value: string): string {
  // Hapus semua karakter selain digit
  const digits = value.replace(/\D/g, '');

  // Bikin potongan sesuai pola NPWP
  const parts = [
    digits.substring(0, 2),
    digits.substring(2, 5),
    digits.substring(5, 8),
    digits.substring(8, 9),
    digits.substring(9, 12),
    digits.substring(12, 15),
  ];

  // Gabungkan dengan titik dan strip
  return parts
    .map((part, idx) => {
      if (!part) return '';
      if (idx === 3) return part + '-';
      if (idx === 5) return part;
      return part + '.';
    })
    .join('')
    .replace(/\.$/, ''); // hilangkan titik di akhir kalau tidak lengkap
}

export default formatNPWP;
