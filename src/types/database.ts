export type IndustryType =
  | 'AI'
  | 'FINANCE'
  | 'RETAIL'
  | 'HEALTHCARE'
  | 'OTHER'
  | 'FOOD_AND_BEVERAGE'
  | 'REAL_ESTATE'
  | 'ENERGY'
  | 'MEDIA_AND_ENTERTAINMENT'
  | 'UTILITIES'
  | 'EDUCATION'
  | 'LOGISTICS'
  | 'PHARMACEUTICALS'
  | 'HOSPITALITY'
  | 'CYBERSECURITY'
  | 'ENGINEERING'
  | 'CONSULTING'
  | 'COMPLIANCE'
  | 'TECHNOLOGY'
  | 'INSURANCE'
  | 'HR'

export type CompanySize =
  | 'SIZE_1_10'
  | 'SIZE_11_50'
  | 'SIZE_51_200'
  | 'SIZE_201_500'
  | 'SIZE_501_1000'
  | 'SIZE_1001_5000'
  | 'SIZE_5000_PLUS'

export type LeadSource = 'REFERRAL' | 'EVENT' | 'LINKEDIN' | 'OTHER'

export type LeadStatus = 'NEW' | 'CONTACTED' | 'PENDING' | 'UNQUALIFIED' | 'QUALIFIED'

export type PeopleRole =
  | 'INTERN'
  | 'RECRUITER'
  | 'TECH'
  | 'PRODUCT_OWNER_MANAGER'
  | 'C_LEVEL_OR_EMPLOYEE'
  | 'INVESTOR'
  | 'PM'
  | 'AGENCY'
  | 'OTHER'

export type FollowupChannel =
  | 'LINKEDIN'
  | 'MEET'
  | 'CALL'
  | 'EMAIL'
  | 'LUNCH'
  | 'COFFEE'
  | 'WHATSAPP'
  | 'SMS'
  | 'OTHER'

export type DealStage = 'DISCOVERY' | 'PROPOSAL_SENT' | 'NEGOTIATION' | 'CLOSING' | 'WON' | 'LOST'

export type Database = {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string
          user_id: string
          name: string
          industry: IndustryType | null
          size: CompanySize | null
          website: string | null
          address: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          industry?: IndustryType | null
          size?: CompanySize | null
          website?: string | null
          address?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          industry?: IndustryType | null
          size?: CompanySize | null
          website?: string | null
          address?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      peoples: {
        Row: {
          id: string
          user_id: string
          name: string
          email: string | null
          phone: string | null
          job_title: string | null
          company_id: string | null
          next_followup_date: string | null
          status: LeadStatus
          role: PeopleRole | null
          lead_source: LeadSource | null
          lead_score: number | null
          is_reachable: boolean
          is_customer: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          email?: string | null
          phone?: string | null
          job_title?: string | null
          company_id?: string | null
          next_followup_date?: string | null
          status?: LeadStatus
          role?: PeopleRole | null
          lead_source?: LeadSource | null
          lead_score?: number | null
          is_reachable?: boolean
          is_customer?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          email?: string | null
          phone?: string | null
          job_title?: string | null
          company_id?: string | null
          next_followup_date?: string | null
          status?: LeadStatus
          role?: PeopleRole | null
          lead_source?: LeadSource | null
          lead_score?: number | null
          is_reachable?: boolean
          is_customer?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'peoples_company_id_fkey'
            columns: ['company_id']
            isOneToOne: false
            referencedRelation: 'companies'
            referencedColumns: ['id']
          },
        ]
      }
      deals: {
        Row: {
          id: string
          user_id: string
          name: string
          value: number | null
          probability: number | null
          stage: DealStage
          people_id: string | null
          company_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          value?: number | null
          probability?: number | null
          stage?: DealStage
          people_id?: string | null
          company_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          value?: number | null
          probability?: number | null
          stage?: DealStage
          people_id?: string | null
          company_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'deals_people_id_fkey'
            columns: ['people_id']
            isOneToOne: false
            referencedRelation: 'peoples'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'deals_company_id_fkey'
            columns: ['company_id']
            isOneToOne: false
            referencedRelation: 'companies'
            referencedColumns: ['id']
          },
        ]
      }
      follow_ups: {
        Row: {
          id: string
          user_id: string
          people_id: string
          deal_id: string | null
          channel: FollowupChannel
          date: string
          start_time: string | null
          end_time: string | null
          notes: string | null
          has_answer: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          people_id: string
          deal_id?: string | null
          channel: FollowupChannel
          date: string
          start_time?: string | null
          end_time?: string | null
          notes?: string | null
          has_answer?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          people_id?: string
          deal_id?: string | null
          channel?: FollowupChannel
          date?: string
          start_time?: string | null
          end_time?: string | null
          notes?: string | null
          has_answer?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'follow_ups_people_id_fkey'
            columns: ['people_id']
            isOneToOne: false
            referencedRelation: 'peoples'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'follow_ups_deal_id_fkey'
            columns: ['deal_id']
            isOneToOne: false
            referencedRelation: 'deals'
            referencedColumns: ['id']
          },
        ]
      }
      template_messages: {
        Row: {
          id: string
          user_id: string
          name: string
          role: PeopleRole | null
          content: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          role?: PeopleRole | null
          content?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          role?: PeopleRole | null
          content?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      industry_type: IndustryType
      company_size: CompanySize
      lead_source: LeadSource
      lead_status: LeadStatus
      people_role: PeopleRole
      followup_channel: FollowupChannel
      deal_stage: DealStage
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Helper types for easier usage
export type Company = Database['public']['Tables']['companies']['Row']
export type CompanyInsert = Database['public']['Tables']['companies']['Insert']
export type CompanyUpdate = Database['public']['Tables']['companies']['Update']

export type People = Database['public']['Tables']['peoples']['Row']
export type PeopleInsert = Database['public']['Tables']['peoples']['Insert']
export type PeopleUpdate = Database['public']['Tables']['peoples']['Update']

export type Deal = Database['public']['Tables']['deals']['Row']
export type DealInsert = Database['public']['Tables']['deals']['Insert']
export type DealUpdate = Database['public']['Tables']['deals']['Update']

export type FollowUp = Database['public']['Tables']['follow_ups']['Row']
export type FollowUpInsert = Database['public']['Tables']['follow_ups']['Insert']
export type FollowUpUpdate = Database['public']['Tables']['follow_ups']['Update']

export type TemplateMessage = Database['public']['Tables']['template_messages']['Row']
export type TemplateMessageInsert = Database['public']['Tables']['template_messages']['Insert']
export type TemplateMessageUpdate = Database['public']['Tables']['template_messages']['Update']

// Prospect2 types (with company and last contacted)
export type Prospect2WithDetails = People & {
  companies: Company | null
  lastContacted: string | null
}

// Pagination types
export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: PaginationMeta
}

// Prospects2 API types
export type Prospects2ListResponse = PaginatedResponse<Prospect2WithDetails>

export interface ProspectsQueryParams {
  page?: number
  limit?: number
  search?: string
}
