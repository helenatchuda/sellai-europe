import mongoose from "mongoose";

const aiStudioSchema = new mongoose.Schema({
    EmailStep:{
    day: number,
    subject: string,
    previewText: string,
    body: string,
    },
    FunnelStage:{
        stage: string,
        description: string,
        conversionEstimate: string,
    },
    LandingPageDraft:{
     headline: string,
     subheadline: string,
     benefits: string,
     ctaText: string,
     priceEur: number,
    },
 AiStudioResult: {
  id: string,
  prompt: string,
  productName: string,
  productType: 'course' | 'ebook' | 'prompt_pack' | 'template' | 'software',
  landingPage: LandingPageDraft,
  emails: EmailStep,
  salesCopy: string,
  videoScript30s: string,
  funnel: FunnelStage,
  createdAt: string,
}
})
