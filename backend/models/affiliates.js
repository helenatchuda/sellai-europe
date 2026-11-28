import mongoose from "mongoose";

const afiliateSchema = new mongoose.Schema({
   AffiliateProduct:{
    id:string,
    title: string,
    category: string,
    priceEur: number,
    commissionPercent: number,
    rating: number,
    reviewsCount: number,
    creatorName: string,
   } ,
   AffiliateLinkItem:{
    id:string,
    productId: string,
    productTitle: string,
    code: string,
    url: string,
    commissionPercent: number,
    createdAt: Date,
   },
   AffiliatePayoutSettings: {
   iban: string,
   accountHolderName: string,
   minPayoutEur: number,
   schedule: 'weekly',
   isVerified: boolean,
   },
   AffiliateDashboardSummary: {
  clicks: number,
  conversions: number,
  pendingEarningsEur: number,
  paidEarningsEur: number,
   } 
})