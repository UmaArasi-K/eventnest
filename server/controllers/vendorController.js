import { findVendors } from '../models/vendorModel.js'

const asString = (v) => (typeof v === 'string' ? v : '')

export function getVendors(req, res) {
  const vendors = findVendors({
    search: asString(req.query.search),
    city: asString(req.query.city),
    category: asString(req.query.category),
  })
  res.json({ total: vendors.length, vendors })
}
