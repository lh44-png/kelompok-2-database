module.exports = (req, res, next) => {
  const { kode_alat, nama_alat, harga_sewa_per_hari } = req.body || {};

  if (
    !kode_alat ||
    !nama_alat ||
    harga_sewa_per_hari === undefined ||
    harga_sewa_per_hari === null ||
    harga_sewa_per_hari === ''
  ) {
    return res.status(400).json({
      message: 'Kode alat, nama alat, dan harga sewa per hari wajib diisi'
    });
  }

  if (Number.isNaN(Number(harga_sewa_per_hari)) || Number(harga_sewa_per_hari) <= 0) {
    return res.status(400).json({
      message: 'Harga sewa per hari harus berupa angka lebih dari 0'
    });
  }

  next();
};
