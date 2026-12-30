export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      audit_trails: {
        Row: {
          browser_name: string | null
          client_id: string | null
          client_name: string | null
          client_phone: string | null
          contract_viewed_at: string | null
          created_at: string
          document_id: string | null
          id: string
          ip_address: string | null
          language: string | null
          masked_ip_address: string | null
          masked_phone: string | null
          operating_system: string | null
          otp_code_entered: string | null
          otp_verification_time: string | null
          otp_verified: boolean | null
          pdf_hash: string | null
          pdf_public_url: string | null
          pdf_storage_path: string | null
          record_id: string
          screen_resolution: string | null
          signature_hash: string | null
          signature_public_url: string | null
          signature_storage_path: string | null
          signature_submitted_at: string | null
          sms_provider_message_id: string | null
          sms_provider_status: string | null
          sms_sent_time: string | null
          time_spent_reading_seconds: number | null
          timezone: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          browser_name?: string | null
          client_id?: string | null
          client_name?: string | null
          client_phone?: string | null
          contract_viewed_at?: string | null
          created_at?: string
          document_id?: string | null
          id?: string
          ip_address?: string | null
          language?: string | null
          masked_ip_address?: string | null
          masked_phone?: string | null
          operating_system?: string | null
          otp_code_entered?: string | null
          otp_verification_time?: string | null
          otp_verified?: boolean | null
          pdf_hash?: string | null
          pdf_public_url?: string | null
          pdf_storage_path?: string | null
          record_id: string
          screen_resolution?: string | null
          signature_hash?: string | null
          signature_public_url?: string | null
          signature_storage_path?: string | null
          signature_submitted_at?: string | null
          sms_provider_message_id?: string | null
          sms_provider_status?: string | null
          sms_sent_time?: string | null
          time_spent_reading_seconds?: number | null
          timezone?: string | null
          user_agent?: string | null
        }
        Update: {
          browser_name?: string | null
          client_id?: string | null
          client_name?: string | null
          client_phone?: string | null
          contract_viewed_at?: string | null
          created_at?: string
          document_id?: string | null
          id?: string
          ip_address?: string | null
          language?: string | null
          masked_ip_address?: string | null
          masked_phone?: string | null
          operating_system?: string | null
          otp_code_entered?: string | null
          otp_verification_time?: string | null
          otp_verified?: boolean | null
          pdf_hash?: string | null
          pdf_public_url?: string | null
          pdf_storage_path?: string | null
          record_id?: string
          screen_resolution?: string | null
          signature_hash?: string | null
          signature_public_url?: string | null
          signature_storage_path?: string | null
          signature_submitted_at?: string | null
          sms_provider_message_id?: string | null
          sms_provider_status?: string | null
          sms_sent_time?: string | null
          time_spent_reading_seconds?: number | null
          timezone?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      loan_leads: {
        Row: {
          ad_id: string | null
          ad_name: string | null
          adset_id: string | null
          adset_name: string | null
          campaign_id: string | null
          campaign_name: string | null
          created_at: string | null
          email: string
          fbc: string | null
          fbclid: string | null
          fbp: string | null
          fireberry_account_id: string | null
          fireberry_synced: boolean | null
          has_property: boolean
          id: string
          income_above_20k: boolean
          landing_page: string | null
          marital_status: string
          name: string
          phone: string
          source: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          ad_id?: string | null
          ad_name?: string | null
          adset_id?: string | null
          adset_name?: string | null
          campaign_id?: string | null
          campaign_name?: string | null
          created_at?: string | null
          email: string
          fbc?: string | null
          fbclid?: string | null
          fbp?: string | null
          fireberry_account_id?: string | null
          fireberry_synced?: boolean | null
          has_property: boolean
          id?: string
          income_above_20k: boolean
          landing_page?: string | null
          marital_status: string
          name: string
          phone: string
          source?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          ad_id?: string | null
          ad_name?: string | null
          adset_id?: string | null
          adset_name?: string | null
          campaign_id?: string | null
          campaign_name?: string | null
          created_at?: string | null
          email?: string
          fbc?: string | null
          fbclid?: string | null
          fbp?: string | null
          fireberry_account_id?: string | null
          fireberry_synced?: boolean | null
          has_property?: boolean
          id?: string
          income_above_20k?: boolean
          landing_page?: string | null
          marital_status?: string
          name?: string
          phone?: string
          source?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: []
      }
      otp_codes: {
        Row: {
          code: string
          created_at: string | null
          expires_at: string
          id: string
          phone: string
          verified: boolean | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string | null
          expires_at: string
          id?: string
          phone: string
          verified?: boolean | null
        }
        Update: {
          code?: string
          created_at?: string | null
          expires_at?: string
          id?: string
          phone?: string
          verified?: boolean | null
        }
        Relationships: []
      }
      poa_flow_logs: {
        Row: {
          client_id: string | null
          created_at: string
          error: string | null
          event: string
          id: string
          payload: Json | null
          record_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          error?: string | null
          event: string
          id?: string
          payload?: Json | null
          record_id?: string | null
          user_agent?: string | null
        }
        Update: {
          client_id?: string | null
          created_at?: string
          error?: string | null
          event?: string
          id?: string
          payload?: Json | null
          record_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      signing_jobs: {
        Row: {
          attempts: number
          audit_data: Json | null
          created_at: string
          document_type: string
          error: string | null
          id: string
          pages: NonNullable<Json>
          record_id: string
          signature_path: string | null
          signed_pdf_url: string | null
          status: string
          unsigned_pdf_path: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          audit_data?: Json | null
          created_at?: string
          document_type?: string
          error?: string | null
          id?: string
          pages: NonNullable<Json>
          record_id: string
          signature_path?: string | null
          signed_pdf_url?: string | null
          status?: string
          unsigned_pdf_path: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          audit_data?: Json | null
          created_at?: string
          document_type?: string
          error?: string | null
          id?: string
          pages?: NonNullable<Json>
          record_id?: string
          signature_path?: string | null
          signed_pdf_url?: string | null
          status?: string
          unsigned_pdf_path?: string
          updated_at?: string
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          id: string
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at?: string | null
        }
        Update: {
          id?: string
          setting_key?: string
          setting_value?: NonNullable<Json>
          updated_at?: string | null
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
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
