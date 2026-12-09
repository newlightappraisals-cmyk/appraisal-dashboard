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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      adjustments: {
        Row: {
          adj_type: string
          amount: number
          assignment_comp_id: string
          driver_code: string
          id: string
          paired_transaction_ids: string[] | null
          rationale: string | null
          support_note_id: string | null
        }
        ComputedFields: never
        Insert: {
          adj_type: string
          amount: number
          assignment_comp_id: string
          driver_code: string
          id?: string
          paired_transaction_ids?: string[] | null
          rationale?: string | null
          support_note_id?: string | null
        }
        Update: {
          adj_type?: string
          amount?: number
          assignment_comp_id?: string
          driver_code?: string
          id?: string
          paired_transaction_ids?: string[] | null
          rationale?: string | null
          support_note_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "adjustments_assignment_comp_id_fkey"
            columns: ["assignment_comp_id"]
            isOneToOne: false
            referencedRelation: "assignment_comps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "adjustments_driver_code_fkey"
            columns: ["driver_code"]
            isOneToOne: false
            referencedRelation: "value_drivers"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "adjustments_support_note_id_fkey"
            columns: ["support_note_id"]
            isOneToOne: false
            referencedRelation: "notes"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_comp_photos: {
        Row: {
          assignment_comp_id: string
          caption_override: string | null
          created_at: string
          display_order: number
          id: string
          include_in_report: boolean
          organization_id: string
          transaction_id: string
          transaction_photo_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_comp_id: string
          caption_override?: string | null
          created_at?: string
          display_order?: number
          id?: string
          include_in_report?: boolean
          organization_id: string
          transaction_id: string
          transaction_photo_id: string
        }
        Update: {
          assignment_comp_id?: string
          caption_override?: string | null
          created_at?: string
          display_order?: number
          id?: string
          include_in_report?: boolean
          organization_id?: string
          transaction_id?: string
          transaction_photo_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_comp_photos_organization_id_assignment_comp_id__fkey"
            columns: ["organization_id", "assignment_comp_id", "transaction_id"]
            isOneToOne: false
            referencedRelation: "assignment_comps"
            referencedColumns: ["organization_id", "id", "transaction_id"]
          },
          {
            foreignKeyName: "assignment_comp_photos_organization_id_transaction_photo_i_fkey"
            columns: [
              "organization_id",
              "transaction_photo_id",
              "transaction_id",
            ]
            isOneToOne: false
            referencedRelation: "transaction_photos"
            referencedColumns: ["organization_id", "id", "transaction_id"]
          },
        ]
      }
      assignment_comps: {
        Row: {
          assignment_id: string
          id: string
          include_in_report: boolean
          organization_id: string
          rank: number | null
          rejection_reason: string | null
          report_order: number | null
          selected: boolean
          selection_reason: string | null
          transaction_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          id?: string
          include_in_report?: boolean
          organization_id: string
          rank?: number | null
          rejection_reason?: string | null
          report_order?: number | null
          selected?: boolean
          selection_reason?: string | null
          transaction_id: string
        }
        Update: {
          assignment_id?: string
          id?: string
          include_in_report?: boolean
          organization_id?: string
          rank?: number | null
          rejection_reason?: string | null
          report_order?: number | null
          selected?: boolean
          selection_reason?: string | null
          transaction_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_comps_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_comps_org_assignment_fk"
            columns: ["organization_id", "assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "assignment_comps_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_comps_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "v_transaction_verification"
            referencedColumns: ["transaction_id"]
          },
        ]
      }
      assignment_events: {
        Row: {
          actor_user_id: string | null
          assignment_id: string
          details: NonNullable<Json>
          event_type: string
          from_stage: string | null
          id: string
          note: string | null
          occurred_at: string
          organization_id: string
          to_stage: string | null
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          assignment_id: string
          details?: NonNullable<Json>
          event_type: string
          from_stage?: string | null
          id?: string
          note?: string | null
          occurred_at?: string
          organization_id: string
          to_stage?: string | null
        }
        Update: {
          actor_user_id?: string | null
          assignment_id?: string
          details?: NonNullable<Json>
          event_type?: string
          from_stage?: string | null
          id?: string
          note?: string | null
          occurred_at?: string
          organization_id?: string
          to_stage?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assignment_events_organization_id_assignment_id_fkey"
            columns: ["organization_id", "assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["organization_id", "id"]
          },
        ]
      }
      assignment_fees: {
        Row: {
          amount: number
          assignment_id: string
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          effective_at: string
          fee_status: string
          fee_type: string
          id: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          assignment_id: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          effective_at?: string
          fee_status?: string
          fee_type?: string
          id?: string
          organization_id: string
        }
        Update: {
          amount?: number
          assignment_id?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          effective_at?: string
          fee_status?: string
          fee_type?: string
          id?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_fees_organization_id_assignment_id_fkey"
            columns: ["organization_id", "assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["organization_id", "id"]
          },
        ]
      }
      assignment_team: {
        Row: {
          assigned_at: string
          assignment_id: string
          assignment_role: string
          id: string
          organization_id: string
          unassigned_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assignment_id: string
          assignment_role: string
          id?: string
          organization_id: string
          unassigned_at?: string | null
          user_id: string
        }
        Update: {
          assigned_at?: string
          assignment_id?: string
          assignment_role?: string
          id?: string
          organization_id?: string
          unassigned_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_team_organization_id_assignment_id_fkey"
            columns: ["organization_id", "assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "assignment_team_organization_id_user_id_fkey"
            columns: ["organization_id", "user_id"]
            isOneToOne: false
            referencedRelation: "organization_members"
            referencedColumns: ["organization_id", "user_id"]
          },
        ]
      }
      assignments: {
        Row: {
          billing_contact_id: string | null
          client: string | null
          client_id: string | null
          created_at: string
          delivered_at: string | null
          due_at: string | null
          effective_date: string | null
          file_no: string
          id: string
          inspection_at: string | null
          intended_use: string | null
          intended_users: string | null
          organization_id: string | null
          priority: string
          property_rights: string | null
          purpose: string | null
          received_at: string
          requester_contact_id: string | null
          scope_of_work: string | null
          status: string
          subject_lot_id: string | null
          updated_at: string
          workflow_stage: string
        }
        ComputedFields: never
        Insert: {
          billing_contact_id?: string | null
          client?: string | null
          client_id?: string | null
          created_at?: string
          delivered_at?: string | null
          due_at?: string | null
          effective_date?: string | null
          file_no: string
          id?: string
          inspection_at?: string | null
          intended_use?: string | null
          intended_users?: string | null
          organization_id?: string | null
          priority?: string
          property_rights?: string | null
          purpose?: string | null
          received_at?: string
          requester_contact_id?: string | null
          scope_of_work?: string | null
          status?: string
          subject_lot_id?: string | null
          updated_at?: string
          workflow_stage?: string
        }
        Update: {
          billing_contact_id?: string | null
          client?: string | null
          client_id?: string | null
          created_at?: string
          delivered_at?: string | null
          due_at?: string | null
          effective_date?: string | null
          file_no?: string
          id?: string
          inspection_at?: string | null
          intended_use?: string | null
          intended_users?: string | null
          organization_id?: string | null
          priority?: string
          property_rights?: string | null
          purpose?: string | null
          received_at?: string
          requester_contact_id?: string | null
          scope_of_work?: string | null
          status?: string
          subject_lot_id?: string | null
          updated_at?: string
          workflow_stage?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignments_org_billing_contact_fk"
            columns: ["organization_id", "billing_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "assignments_org_client_fk"
            columns: ["organization_id", "client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "assignments_org_requester_fk"
            columns: ["organization_id", "requester_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "assignments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_subject_lot_id_fkey"
            columns: ["subject_lot_id"]
            isOneToOne: false
            referencedRelation: "strata_lots"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          changed_at: string
          changed_by: string
          id: number
          new_row: Json | null
          old_row: Json | null
          record_id: string | null
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_at?: string
          changed_by?: string
          id?: number
          new_row?: Json | null
          old_row?: Json | null
          record_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          changed_at?: string
          changed_by?: string
          id?: number
          new_row?: Json | null
          old_row?: Json | null
          record_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      buildings: {
        Row: {
          column_grid: string | null
          complex_id: string
          created_at: string
          exterior_cladding: string | null
          exterior_condition: number | null
          extra: NonNullable<Json>
          floor_load_psf: number | null
          id: string
          label: string | null
          notes: string | null
          roof_condition: number | null
          roof_type: string | null
          roof_year: number | null
          seismic_upgrade: boolean | null
          slab_thickness_in: number | null
          sprinkler_type: string | null
          stories: number | null
          structure: string | null
          typical_clear_height_ft: number | null
          year_built: number | null
        }
        ComputedFields: never
        Insert: {
          column_grid?: string | null
          complex_id: string
          created_at?: string
          exterior_cladding?: string | null
          exterior_condition?: number | null
          extra?: NonNullable<Json>
          floor_load_psf?: number | null
          id?: string
          label?: string | null
          notes?: string | null
          roof_condition?: number | null
          roof_type?: string | null
          roof_year?: number | null
          seismic_upgrade?: boolean | null
          slab_thickness_in?: number | null
          sprinkler_type?: string | null
          stories?: number | null
          structure?: string | null
          typical_clear_height_ft?: number | null
          year_built?: number | null
        }
        Update: {
          column_grid?: string | null
          complex_id?: string
          created_at?: string
          exterior_cladding?: string | null
          exterior_condition?: number | null
          extra?: NonNullable<Json>
          floor_load_psf?: number | null
          id?: string
          label?: string | null
          notes?: string | null
          roof_condition?: number | null
          roof_type?: string | null
          roof_year?: number | null
          seismic_upgrade?: boolean | null
          slab_thickness_in?: number | null
          sprinkler_type?: string | null
          stories?: number | null
          structure?: string | null
          typical_clear_height_ft?: number | null
          year_built?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "buildings_complex_id_fkey"
            columns: ["complex_id"]
            isOneToOne: false
            referencedRelation: "complexes"
            referencedColumns: ["id"]
          },
        ]
      }
      cap_rates: {
        Row: {
          cap_rate: number | null
          expenses: Json | null
          gross_income: number | null
          id: string
          noi: number | null
          noi_basis: string | null
          notes: string | null
          price_used: number
          reliability: number | null
          transaction_id: string
          vacancy_pct: number | null
        }
        ComputedFields: never
        Insert: {
          cap_rate?: never
          expenses?: Json | null
          gross_income?: number | null
          id?: string
          noi?: number | null
          noi_basis?: string | null
          notes?: string | null
          price_used: number
          reliability?: number | null
          transaction_id: string
          vacancy_pct?: number | null
        }
        Update: {
          cap_rate?: never
          expenses?: Json | null
          gross_income?: number | null
          id?: string
          noi?: number | null
          noi_basis?: string | null
          notes?: string | null
          price_used?: number
          reliability?: number | null
          transaction_id?: string
          vacancy_pct?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cap_rates_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cap_rates_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "v_transaction_verification"
            referencedColumns: ["transaction_id"]
          },
        ]
      }
      client_contacts: {
        Row: {
          client_id: string
          contact_id: string
          created_at: string
          id: string
          is_primary: boolean
          organization_id: string
          relationship_role: string
          valid_from: string | null
          valid_to: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          contact_id: string
          created_at?: string
          id?: string
          is_primary?: boolean
          organization_id: string
          relationship_role?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Update: {
          client_id?: string
          contact_id?: string
          created_at?: string
          id?: string
          is_primary?: boolean
          organization_id?: string
          relationship_role?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_contacts_organization_id_client_id_fkey"
            columns: ["organization_id", "client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "client_contacts_organization_id_contact_id_fkey"
            columns: ["organization_id", "contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "client_contacts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_logo_assets: {
        Row: {
          alt_text: string | null
          client_id: string
          created_at: string
          id: string
          is_active: boolean
          label: string
          mime_type: string
          object_path: string
          organization_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          client_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          mime_type: string
          object_path: string
          organization_id: string
          uploaded_by?: string | null
        }
        Update: {
          alt_text?: string | null
          client_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          mime_type?: string
          object_path?: string
          organization_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_logo_assets_organization_id_client_id_fkey"
            columns: ["organization_id", "client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "client_logo_assets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          archived_at: string | null
          client_code: string | null
          client_type: string
          created_at: string
          created_by: string | null
          display_name: string | null
          id: string
          industry: string | null
          legal_name: string
          notes: string | null
          organization_id: string
          preferred_contact_method: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          client_code?: string | null
          client_type: string
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          id?: string
          industry?: string | null
          legal_name: string
          notes?: string | null
          organization_id: string
          preferred_contact_method?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          client_code?: string | null
          client_type?: string
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          id?: string
          industry?: string | null
          legal_name?: string
          notes?: string | null
          organization_id?: string
          preferred_contact_method?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clients_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      complexes: {
        Row: {
          address: string | null
          area_trend: string | null
          created_at: string
          drive_min_to_airport: number | null
          drive_min_to_border: number | null
          drive_min_to_highway: number | null
          drive_min_to_port: number | null
          environmental_notes: string | null
          extra: NonNullable<Json>
          fits_53ft_trailer: boolean | null
          flood_zone: string | null
          geom: unknown
          hours_restrictions: string | null
          id: string
          municipality: string | null
          name: string | null
          neighbouring_uses: string | null
          outdoor_storage_allowed: boolean | null
          overnight_truck_parking: boolean | null
          permitted_uses: string | null
          rental_restrictions: string | null
          road_classification: string | null
          road_frontage: string | null
          signage_bylaw: string | null
          site_area_sf: number | null
          strata_manager: string | null
          strata_plan: string
          submarket_id: number | null
          total_lots: number | null
          total_parking_stalls: number | null
          traffic_count: number | null
          truck_court_depth_ft: number | null
          use_restrictions: string | null
          visitor_parking_stalls: number | null
          zoning: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          area_trend?: string | null
          created_at?: string
          drive_min_to_airport?: number | null
          drive_min_to_border?: number | null
          drive_min_to_highway?: number | null
          drive_min_to_port?: number | null
          environmental_notes?: string | null
          extra?: NonNullable<Json>
          fits_53ft_trailer?: boolean | null
          flood_zone?: string | null
          geom?: unknown
          hours_restrictions?: string | null
          id?: string
          municipality?: string | null
          name?: string | null
          neighbouring_uses?: string | null
          outdoor_storage_allowed?: boolean | null
          overnight_truck_parking?: boolean | null
          permitted_uses?: string | null
          rental_restrictions?: string | null
          road_classification?: string | null
          road_frontage?: string | null
          signage_bylaw?: string | null
          site_area_sf?: number | null
          strata_manager?: string | null
          strata_plan: string
          submarket_id?: number | null
          total_lots?: number | null
          total_parking_stalls?: number | null
          traffic_count?: number | null
          truck_court_depth_ft?: number | null
          use_restrictions?: string | null
          visitor_parking_stalls?: number | null
          zoning?: string | null
        }
        Update: {
          address?: string | null
          area_trend?: string | null
          created_at?: string
          drive_min_to_airport?: number | null
          drive_min_to_border?: number | null
          drive_min_to_highway?: number | null
          drive_min_to_port?: number | null
          environmental_notes?: string | null
          extra?: NonNullable<Json>
          fits_53ft_trailer?: boolean | null
          flood_zone?: string | null
          geom?: unknown
          hours_restrictions?: string | null
          id?: string
          municipality?: string | null
          name?: string | null
          neighbouring_uses?: string | null
          outdoor_storage_allowed?: boolean | null
          overnight_truck_parking?: boolean | null
          permitted_uses?: string | null
          rental_restrictions?: string | null
          road_classification?: string | null
          road_frontage?: string | null
          signage_bylaw?: string | null
          site_area_sf?: number | null
          strata_manager?: string | null
          strata_plan?: string
          submarket_id?: number | null
          total_lots?: number | null
          total_parking_stalls?: number | null
          traffic_count?: number | null
          truck_court_depth_ft?: number | null
          use_restrictions?: string | null
          visitor_parking_stalls?: number | null
          zoning?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "complexes_submarket_id_fkey"
            columns: ["submarket_id"]
            isOneToOne: false
            referencedRelation: "submarkets"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          email: string | null
          firm: string | null
          id: string
          name: string
          notes: string | null
          organization_id: string | null
          phone: string | null
          role: string | null
        }
        ComputedFields: never
        Insert: {
          email?: string | null
          firm?: string | null
          id?: string
          name: string
          notes?: string | null
          organization_id?: string | null
          phone?: string | null
          role?: string | null
        }
        Update: {
          email?: string | null
          firm?: string | null
          id?: string
          name?: string
          notes?: string | null
          organization_id?: string | null
          phone?: string | null
          role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contacts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          caption: string | null
          created_at: string
          doc_type: string
          embedding: string | null
          file_path: string
          id: string
          record_id: string
          record_table: string
          taken_on: string | null
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          doc_type: string
          embedding?: string | null
          file_path: string
          id?: string
          record_id: string
          record_table: string
          taken_on?: string | null
        }
        Update: {
          caption?: string | null
          created_at?: string
          doc_type?: string
          embedding?: string | null
          file_path?: string
          id?: string
          record_id?: string
          record_table?: string
          taken_on?: string | null
        }
        Relationships: []
      }
      invoice_lines: {
        Row: {
          assignment_id: string | null
          description: string
          id: string
          invoice_id: string
          line_subtotal: number
          line_total: number
          organization_id: string
          quantity: number
          tax_amount: number
          tax_rate: number
          unit_amount: number
        }
        ComputedFields: never
        Insert: {
          assignment_id?: string | null
          description: string
          id?: string
          invoice_id: string
          line_subtotal: number
          line_total: number
          organization_id: string
          quantity?: number
          tax_amount?: number
          tax_rate?: number
          unit_amount: number
        }
        Update: {
          assignment_id?: string | null
          description?: string
          id?: string
          invoice_id?: string
          line_subtotal?: number
          line_total?: number
          organization_id?: string
          quantity?: number
          tax_amount?: number
          tax_rate?: number
          unit_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_lines_organization_id_assignment_id_fkey"
            columns: ["organization_id", "assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "invoice_lines_organization_id_invoice_id_fkey"
            columns: ["organization_id", "invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["organization_id", "id"]
          },
        ]
      }
      invoice_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          invoice_id: string
          notes: string | null
          organization_id: string
          payment_method: string | null
          received_at: string
          recorded_by: string | null
          reference: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          invoice_id: string
          notes?: string | null
          organization_id: string
          payment_method?: string | null
          received_at?: string
          recorded_by?: string | null
          reference?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          invoice_id?: string
          notes?: string | null
          organization_id?: string
          payment_method?: string | null
          received_at?: string
          recorded_by?: string | null
          reference?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_payments_organization_id_invoice_id_fkey"
            columns: ["organization_id", "invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["organization_id", "id"]
          },
        ]
      }
      invoices: {
        Row: {
          assignment_id: string | null
          client_id: string
          created_at: string
          created_by: string | null
          currency: string
          due_on: string | null
          id: string
          invoice_number: string
          issued_on: string | null
          notes: string | null
          organization_id: string
          status: string
          subtotal: number
          tax_total: number
          total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assignment_id?: string | null
          client_id: string
          created_at?: string
          created_by?: string | null
          currency?: string
          due_on?: string | null
          id?: string
          invoice_number: string
          issued_on?: string | null
          notes?: string | null
          organization_id: string
          status?: string
          subtotal?: number
          tax_total?: number
          total?: number
          updated_at?: string
        }
        Update: {
          assignment_id?: string | null
          client_id?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          due_on?: string | null
          id?: string
          invoice_number?: string
          issued_on?: string | null
          notes?: string | null
          organization_id?: string
          status?: string
          subtotal?: number
          tax_total?: number
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_organization_id_assignment_id_fkey"
            columns: ["organization_id", "assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "invoices_organization_id_client_id_fkey"
            columns: ["organization_id", "client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["organization_id", "id"]
          },
        ]
      }
      leases: {
        Row: {
          additional_rent_psf: number | null
          area_sf_at_lease: number | null
          arms_length: boolean
          commencement: string | null
          created_at: string
          escalations: string | null
          free_rent_months: number | null
          id: string
          lease_basis: string | null
          net_rent_psf: number | null
          permitted_use: string | null
          renewal_options: string | null
          source_id: number | null
          source_ref: string | null
          strata_lot_id: string
          tenant: string | null
          term_months: number | null
          ti_allowance_psf: number | null
        }
        ComputedFields: never
        Insert: {
          additional_rent_psf?: number | null
          area_sf_at_lease?: number | null
          arms_length?: boolean
          commencement?: string | null
          created_at?: string
          escalations?: string | null
          free_rent_months?: number | null
          id?: string
          lease_basis?: string | null
          net_rent_psf?: number | null
          permitted_use?: string | null
          renewal_options?: string | null
          source_id?: number | null
          source_ref?: string | null
          strata_lot_id: string
          tenant?: string | null
          term_months?: number | null
          ti_allowance_psf?: number | null
        }
        Update: {
          additional_rent_psf?: number | null
          area_sf_at_lease?: number | null
          arms_length?: boolean
          commencement?: string | null
          created_at?: string
          escalations?: string | null
          free_rent_months?: number | null
          id?: string
          lease_basis?: string | null
          net_rent_psf?: number | null
          permitted_use?: string | null
          renewal_options?: string | null
          source_id?: number | null
          source_ref?: string | null
          strata_lot_id?: string
          tenant?: string | null
          term_months?: number | null
          ti_allowance_psf?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "leases_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leases_strata_lot_id_fkey"
            columns: ["strata_lot_id"]
            isOneToOne: false
            referencedRelation: "strata_lots"
            referencedColumns: ["id"]
          },
        ]
      }
      note_value_drivers: {
        Row: {
          direction: number
          driver_code: string
          magnitude_pct: number | null
          note_id: string
          rationale: string | null
          stated_by_nav: boolean
        }
        ComputedFields: never
        Insert: {
          direction: number
          driver_code: string
          magnitude_pct?: number | null
          note_id: string
          rationale?: string | null
          stated_by_nav?: boolean
        }
        Update: {
          direction?: number
          driver_code?: string
          magnitude_pct?: number | null
          note_id?: string
          rationale?: string | null
          stated_by_nav?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "note_value_drivers_driver_code_fkey"
            columns: ["driver_code"]
            isOneToOne: false
            referencedRelation: "value_drivers"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "note_value_drivers_note_id_fkey"
            columns: ["note_id"]
            isOneToOne: false
            referencedRelation: "notes"
            referencedColumns: ["id"]
          },
        ]
      }
      notes: {
        Row: {
          body: string
          created_at: string
          created_by: string
          embedding: string | null
          id: string
          kind: string
          record_id: string
          record_table: string
          voice_entry_id: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string
          embedding?: string | null
          id?: string
          kind: string
          record_id: string
          record_table: string
          voice_entry_id?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string
          embedding?: string | null
          id?: string
          kind?: string
          record_id?: string
          record_table?: string
          voice_entry_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notes_voice_entry_id_fkey"
            columns: ["voice_entry_id"]
            isOneToOne: false
            referencedRelation: "voice_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          created_at: string
          is_active: boolean
          organization_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          is_active?: boolean
          organization_id: string
          role?: string
          user_id: string
        }
        Update: {
          created_at?: string
          is_active?: boolean
          organization_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          archived_at: string | null
          country_code: string
          created_at: string
          id: string
          legal_name: string | null
          name: string
          region_code: string
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          country_code?: string
          created_at?: string
          id?: string
          legal_name?: string | null
          name: string
          region_code?: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          country_code?: string
          created_at?: string
          id?: string
          legal_name?: string | null
          name?: string
          region_code?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      rating_scales: {
        Row: {
          definition: string
          scale: string
          score: number
        }
        ComputedFields: never
        Insert: {
          definition: string
          scale: string
          score: number
        }
        Update: {
          definition?: string
          scale?: string
          score?: number
        }
        Relationships: []
      }
      report_templates: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          name: string
          organization_id: string
          output_format: string
          template_key: string
          template_spec: NonNullable<Json>
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name: string
          organization_id: string
          output_format?: string
          template_key: string
          template_spec?: NonNullable<Json>
          version: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name?: string
          organization_id?: string
          output_format?: string
          template_key?: string
          template_spec?: NonNullable<Json>
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "report_templates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      report_versions: {
        Row: {
          assignment_id: string
          client_logo_asset_id: string | null
          created_at: string
          created_by: string | null
          data_snapshot: NonNullable<Json>
          finalized_at: string | null
          generated_at: string | null
          id: string
          include_client_logo: boolean
          organization_id: string
          status: string
          storage_path: string | null
          template_id: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          client_logo_asset_id?: string | null
          created_at?: string
          created_by?: string | null
          data_snapshot?: NonNullable<Json>
          finalized_at?: string | null
          generated_at?: string | null
          id?: string
          include_client_logo?: boolean
          organization_id: string
          status?: string
          storage_path?: string | null
          template_id?: string | null
          version: number
        }
        Update: {
          assignment_id?: string
          client_logo_asset_id?: string | null
          created_at?: string
          created_by?: string | null
          data_snapshot?: NonNullable<Json>
          finalized_at?: string | null
          generated_at?: string | null
          id?: string
          include_client_logo?: boolean
          organization_id?: string
          status?: string
          storage_path?: string | null
          template_id?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "report_versions_client_logo_fk"
            columns: ["organization_id", "client_logo_asset_id"]
            isOneToOne: false
            referencedRelation: "client_logo_assets"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "report_versions_organization_id_assignment_id_fkey"
            columns: ["organization_id", "assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "report_versions_organization_id_template_id_fkey"
            columns: ["organization_id", "template_id"]
            isOneToOne: false
            referencedRelation: "report_templates"
            referencedColumns: ["organization_id", "id"]
          },
        ]
      }
      source_evidence: {
        Row: {
          accessed_at: string | null
          confidence: number | null
          created_at: string
          created_by: string | null
          id: string
          license_or_usage_notes: string | null
          notes: string | null
          organization_id: string
          record_id: string
          record_type: string
          source_id: number | null
          source_reference: string | null
          source_url: string | null
          verification_status: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          accessed_at?: string | null
          confidence?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          license_or_usage_notes?: string | null
          notes?: string | null
          organization_id: string
          record_id: string
          record_type: string
          source_id?: number | null
          source_reference?: string | null
          source_url?: string | null
          verification_status?: string
          verified_at?: string | null
        }
        Update: {
          accessed_at?: string | null
          confidence?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          license_or_usage_notes?: string | null
          notes?: string | null
          organization_id?: string
          record_id?: string
          record_type?: string
          source_id?: number | null
          source_reference?: string | null
          source_url?: string | null
          verification_status?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "source_evidence_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "source_evidence_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "sources"
            referencedColumns: ["id"]
          },
        ]
      }
      sources: {
        Row: {
          id: number
          licence_notes: string | null
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          licence_notes?: string | null
          name: string
        }
        Update: {
          id?: number
          licence_notes?: string | null
          name?: string
        }
        Relationships: []
      }
      spatial_ref_sys: {
        Row: {
          auth_name: string | null
          auth_srid: number | null
          proj4text: string | null
          srid: number
          srtext: string | null
        }
        ComputedFields: never
        Insert: {
          auth_name?: string | null
          auth_srid?: number | null
          proj4text?: string | null
          srid: number
          srtext?: string | null
        }
        Update: {
          auth_name?: string | null
          auth_srid?: number | null
          proj4text?: string | null
          srid?: number
          srtext?: string | null
        }
        Relationships: []
      }
      strata_financials: {
        Row: {
          annual_budget: number | null
          annual_property_tax: number | null
          as_of: string
          assessed_improvement: number | null
          assessed_land: number | null
          crf_balance: number | null
          crf_pct_of_budget: number | null
          depreciation_report_date: string | null
          depreciation_report_funding: string | null
          fee_includes: string[] | null
          fee_per_sf_month: number | null
          id: string
          insurance_deductible: number | null
          litigation_or_claims: string | null
          monthly_fee: number | null
          notes: string | null
          source_id: number | null
          special_levies_history: string | null
          special_levies_pending: number | null
          strata_lot_id: string
          tax_class: string | null
        }
        ComputedFields: never
        Insert: {
          annual_budget?: number | null
          annual_property_tax?: number | null
          as_of: string
          assessed_improvement?: number | null
          assessed_land?: number | null
          crf_balance?: number | null
          crf_pct_of_budget?: never
          depreciation_report_date?: string | null
          depreciation_report_funding?: string | null
          fee_includes?: string[] | null
          fee_per_sf_month?: number | null
          id?: string
          insurance_deductible?: number | null
          litigation_or_claims?: string | null
          monthly_fee?: number | null
          notes?: string | null
          source_id?: number | null
          special_levies_history?: string | null
          special_levies_pending?: number | null
          strata_lot_id: string
          tax_class?: string | null
        }
        Update: {
          annual_budget?: number | null
          annual_property_tax?: number | null
          as_of?: string
          assessed_improvement?: number | null
          assessed_land?: number | null
          crf_balance?: number | null
          crf_pct_of_budget?: never
          depreciation_report_date?: string | null
          depreciation_report_funding?: string | null
          fee_includes?: string[] | null
          fee_per_sf_month?: number | null
          id?: string
          insurance_deductible?: number | null
          litigation_or_claims?: string | null
          monthly_fee?: number | null
          notes?: string | null
          source_id?: number | null
          special_levies_history?: string | null
          special_levies_pending?: number | null
          strata_lot_id?: string
          tax_class?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "strata_financials_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "strata_financials_strata_lot_id_fkey"
            columns: ["strata_lot_id"]
            isOneToOne: false
            referencedRelation: "strata_lots"
            referencedColumns: ["id"]
          },
        ]
      }
      strata_lots: {
        Row: {
          area_measured_on: string | null
          area_source: string | null
          building_id: string | null
          ceiling_height_max_ft: number | null
          ceiling_height_min_ft: number | null
          civic_address: string | null
          clear_height_ft: number | null
          column_spacing: string | null
          complex_id: string
          compressed_air: boolean | null
          cooling: string | null
          created_at: string
          dist_to_entrance_ft: number | null
          dist_to_truck_court_ft: number | null
          dock_doors: number | null
          dock_levelers: number | null
          drive_in_ramp: boolean | null
          exposures: string[] | null
          extra: NonNullable<Json>
          floor_level: number | null
          gas: boolean | null
          geom: unknown
          grade_door_size: string | null
          grade_doors: number | null
          heating: string | null
          id: string
          layout_efficiency: number | null
          legal_description: string | null
          main_floor_sf: number | null
          mezz_finished: boolean | null
          mezz_sf: number | null
          natural_light: number | null
          office_sf: number | null
          overall_appeal: number | null
          overall_condition: number | null
          owner_user_appeal: number | null
          parking_exclusive: number | null
          parking_shared_share: string | null
          pid: string | null
          position_in_complex: string | null
          power_amps: number | null
          power_phase: number | null
          power_volts: number | null
          signage_rights: string | null
          strata_lot_no: number
          street_frontage_ft: number | null
          total_area_sf: number | null
          truck_court_access: string | null
          unit_entitlement: number | null
          unit_no: string | null
          ventilation: string | null
          visibility_rating: number | null
          warehouse_sf: number | null
          washrooms: number | null
        }
        ComputedFields: never
        Insert: {
          area_measured_on?: string | null
          area_source?: string | null
          building_id?: string | null
          ceiling_height_max_ft?: number | null
          ceiling_height_min_ft?: number | null
          civic_address?: string | null
          clear_height_ft?: number | null
          column_spacing?: string | null
          complex_id: string
          compressed_air?: boolean | null
          cooling?: string | null
          created_at?: string
          dist_to_entrance_ft?: number | null
          dist_to_truck_court_ft?: number | null
          dock_doors?: number | null
          dock_levelers?: number | null
          drive_in_ramp?: boolean | null
          exposures?: string[] | null
          extra?: NonNullable<Json>
          floor_level?: number | null
          gas?: boolean | null
          geom?: unknown
          grade_door_size?: string | null
          grade_doors?: number | null
          heating?: string | null
          id?: string
          layout_efficiency?: number | null
          legal_description?: string | null
          main_floor_sf?: number | null
          mezz_finished?: boolean | null
          mezz_sf?: number | null
          natural_light?: number | null
          office_sf?: number | null
          overall_appeal?: number | null
          overall_condition?: number | null
          owner_user_appeal?: number | null
          parking_exclusive?: number | null
          parking_shared_share?: string | null
          pid?: string | null
          position_in_complex?: string | null
          power_amps?: number | null
          power_phase?: number | null
          power_volts?: number | null
          signage_rights?: string | null
          strata_lot_no: number
          street_frontage_ft?: number | null
          total_area_sf?: number | null
          truck_court_access?: string | null
          unit_entitlement?: number | null
          unit_no?: string | null
          ventilation?: string | null
          visibility_rating?: number | null
          warehouse_sf?: number | null
          washrooms?: number | null
        }
        Update: {
          area_measured_on?: string | null
          area_source?: string | null
          building_id?: string | null
          ceiling_height_max_ft?: number | null
          ceiling_height_min_ft?: number | null
          civic_address?: string | null
          clear_height_ft?: number | null
          column_spacing?: string | null
          complex_id?: string
          compressed_air?: boolean | null
          cooling?: string | null
          created_at?: string
          dist_to_entrance_ft?: number | null
          dist_to_truck_court_ft?: number | null
          dock_doors?: number | null
          dock_levelers?: number | null
          drive_in_ramp?: boolean | null
          exposures?: string[] | null
          extra?: NonNullable<Json>
          floor_level?: number | null
          gas?: boolean | null
          geom?: unknown
          grade_door_size?: string | null
          grade_doors?: number | null
          heating?: string | null
          id?: string
          layout_efficiency?: number | null
          legal_description?: string | null
          main_floor_sf?: number | null
          mezz_finished?: boolean | null
          mezz_sf?: number | null
          natural_light?: number | null
          office_sf?: number | null
          overall_appeal?: number | null
          overall_condition?: number | null
          owner_user_appeal?: number | null
          parking_exclusive?: number | null
          parking_shared_share?: string | null
          pid?: string | null
          position_in_complex?: string | null
          power_amps?: number | null
          power_phase?: number | null
          power_volts?: number | null
          signage_rights?: string | null
          strata_lot_no?: number
          street_frontage_ft?: number | null
          total_area_sf?: number | null
          truck_court_access?: string | null
          unit_entitlement?: number | null
          unit_no?: string | null
          ventilation?: string | null
          visibility_rating?: number | null
          warehouse_sf?: number | null
          washrooms?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "strata_lots_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "strata_lots_complex_id_fkey"
            columns: ["complex_id"]
            isOneToOne: false
            referencedRelation: "complexes"
            referencedColumns: ["id"]
          },
        ]
      }
      submarkets: {
        Row: {
          boundary: unknown
          id: number
          name: string
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          boundary?: unknown
          id?: number
          name: string
          notes?: string | null
        }
        Update: {
          boundary?: unknown
          id?: number
          name?: string
          notes?: string | null
        }
        Relationships: []
      }
      transaction_photos: {
        Row: {
          attribution: string | null
          caption: string | null
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          mime_type: string
          object_path: string
          organization_id: string
          source_reference: string | null
          transaction_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          attribution?: string | null
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          mime_type: string
          object_path: string
          organization_id: string
          source_reference?: string | null
          transaction_id: string
          uploaded_by?: string | null
        }
        Update: {
          attribution?: string | null
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          mime_type?: string
          object_path?: string
          organization_id?: string
          source_reference?: string | null
          transaction_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transaction_photos_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transaction_photos_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transaction_photos_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "v_transaction_verification"
            referencedColumns: ["transaction_id"]
          },
        ]
      }
      transactions: {
        Row: {
          area_sf_at_sale: number | null
          arms_length: boolean
          chattels_value: number | null
          clear_height_at_sale_ft: number | null
          completion_date: string | null
          condition_at_sale: number | null
          conditions: string | null
          contract_date: string | null
          created_at: string
          days_on_market: number | null
          financing: string | null
          id: string
          in_place_rent_psf: number | null
          lender: string | null
          list_date: string | null
          list_price: number | null
          mortgage_amount: number | null
          motivation: string | null
          non_arms_length_reason: string | null
          price: number | null
          price_psf: number | null
          purchaser: string | null
          purchaser_type: string | null
          source_id: number | null
          source_ref: string | null
          strata_fee_at_sale: number | null
          strata_lot_id: string
          tenancy_at_sale: string | null
          txn_type: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          area_sf_at_sale?: number | null
          arms_length?: boolean
          chattels_value?: number | null
          clear_height_at_sale_ft?: number | null
          completion_date?: string | null
          condition_at_sale?: number | null
          conditions?: string | null
          contract_date?: string | null
          created_at?: string
          days_on_market?: number | null
          financing?: string | null
          id?: string
          in_place_rent_psf?: number | null
          lender?: string | null
          list_date?: string | null
          list_price?: number | null
          mortgage_amount?: number | null
          motivation?: string | null
          non_arms_length_reason?: string | null
          price?: number | null
          price_psf?: never
          purchaser?: string | null
          purchaser_type?: string | null
          source_id?: number | null
          source_ref?: string | null
          strata_fee_at_sale?: number | null
          strata_lot_id: string
          tenancy_at_sale?: string | null
          txn_type: string
          vendor?: string | null
        }
        Update: {
          area_sf_at_sale?: number | null
          arms_length?: boolean
          chattels_value?: number | null
          clear_height_at_sale_ft?: number | null
          completion_date?: string | null
          condition_at_sale?: number | null
          conditions?: string | null
          contract_date?: string | null
          created_at?: string
          days_on_market?: number | null
          financing?: string | null
          id?: string
          in_place_rent_psf?: number | null
          lender?: string | null
          list_date?: string | null
          list_price?: number | null
          mortgage_amount?: number | null
          motivation?: string | null
          non_arms_length_reason?: string | null
          price?: number | null
          price_psf?: never
          purchaser?: string | null
          purchaser_type?: string | null
          source_id?: number | null
          source_ref?: string | null
          strata_fee_at_sale?: number | null
          strata_lot_id?: string
          tenancy_at_sale?: string | null
          txn_type?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transactions_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_strata_lot_id_fkey"
            columns: ["strata_lot_id"]
            isOneToOne: false
            referencedRelation: "strata_lots"
            referencedColumns: ["id"]
          },
        ]
      }
      unit_components: {
        Row: {
          building_id: string | null
          component: string
          condition_rating: number | null
          id: string
          notes: string | null
          remaining_life_years: number | null
          responsibility: string | null
          strata_lot_id: string | null
          year_installed: number | null
        }
        ComputedFields: never
        Insert: {
          building_id?: string | null
          component: string
          condition_rating?: number | null
          id?: string
          notes?: string | null
          remaining_life_years?: number | null
          responsibility?: string | null
          strata_lot_id?: string | null
          year_installed?: number | null
        }
        Update: {
          building_id?: string | null
          component?: string
          condition_rating?: number | null
          id?: string
          notes?: string | null
          remaining_life_years?: number | null
          responsibility?: string | null
          strata_lot_id?: string | null
          year_installed?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "unit_components_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "unit_components_strata_lot_id_fkey"
            columns: ["strata_lot_id"]
            isOneToOne: false
            referencedRelation: "strata_lots"
            referencedColumns: ["id"]
          },
        ]
      }
      unit_finish_areas: {
        Row: {
          area_sf: number | null
          area_type: string
          ceiling_finish: string | null
          condition_rating: number | null
          contributory_value_notes: string | null
          created_at: string
          est_replacement_cost: number | null
          floor_finish: string | null
          floor_level: number | null
          hvac_in_area: string | null
          id: string
          lighting: string | null
          quality_rating: number | null
          strata_lot_id: string
          wall_finish: string | null
          year_renovated: number | null
        }
        ComputedFields: never
        Insert: {
          area_sf?: number | null
          area_type: string
          ceiling_finish?: string | null
          condition_rating?: number | null
          contributory_value_notes?: string | null
          created_at?: string
          est_replacement_cost?: number | null
          floor_finish?: string | null
          floor_level?: number | null
          hvac_in_area?: string | null
          id?: string
          lighting?: string | null
          quality_rating?: number | null
          strata_lot_id: string
          wall_finish?: string | null
          year_renovated?: number | null
        }
        Update: {
          area_sf?: number | null
          area_type?: string
          ceiling_finish?: string | null
          condition_rating?: number | null
          contributory_value_notes?: string | null
          created_at?: string
          est_replacement_cost?: number | null
          floor_finish?: string | null
          floor_level?: number | null
          hvac_in_area?: string | null
          id?: string
          lighting?: string | null
          quality_rating?: number | null
          strata_lot_id?: string
          wall_finish?: string | null
          year_renovated?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "unit_finish_areas_strata_lot_id_fkey"
            columns: ["strata_lot_id"]
            isOneToOne: false
            referencedRelation: "strata_lots"
            referencedColumns: ["id"]
          },
        ]
      }
      value_drivers: {
        Row: {
          category: string
          code: string
          description: string | null
          label: string
        }
        ComputedFields: never
        Insert: {
          category: string
          code: string
          description?: string | null
          label: string
        }
        Update: {
          category?: string
          code?: string
          description?: string | null
          label?: string
        }
        Relationships: []
      }
      verifications: {
        Row: {
          contact_id: string | null
          id: string
          level: number
          method: string | null
          notes: string | null
          record_id: string
          record_table: string
          verified_by: string
          verified_on: string
        }
        ComputedFields: never
        Insert: {
          contact_id?: string | null
          id?: string
          level: number
          method?: string | null
          notes?: string | null
          record_id: string
          record_table: string
          verified_by?: string
          verified_on?: string
        }
        Update: {
          contact_id?: string | null
          id?: string
          level?: number
          method?: string | null
          notes?: string | null
          record_id?: string
          record_table?: string
          verified_by?: string
          verified_on?: string
        }
        Relationships: [
          {
            foreignKeyName: "verifications_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      voice_entries: {
        Row: {
          audio_path: string | null
          confidence: Json | null
          created_at: string
          extracted: Json | null
          id: string
          missing_fields: string[] | null
          reviewed_at: string | null
          status: string
          target_id: string | null
          target_table: string | null
          transcript: string
        }
        ComputedFields: never
        Insert: {
          audio_path?: string | null
          confidence?: Json | null
          created_at?: string
          extracted?: Json | null
          id?: string
          missing_fields?: string[] | null
          reviewed_at?: string | null
          status?: string
          target_id?: string | null
          target_table?: string | null
          transcript: string
        }
        Update: {
          audio_path?: string | null
          confidence?: Json | null
          created_at?: string
          extracted?: Json | null
          id?: string
          missing_fields?: string[] | null
          reviewed_at?: string | null
          status?: string
          target_id?: string | null
          target_table?: string | null
          transcript?: string
        }
        Relationships: []
      }
    }
    Views: {
      geography_columns: {
        Row: {
          coord_dimension: number | null
          f_geography_column: unknown
          f_table_catalog: unknown
          f_table_name: unknown
          f_table_schema: unknown
          srid: number | null
          type: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      geometry_columns: {
        Row: {
          coord_dimension: number | null
          f_geometry_column: unknown
          f_table_catalog: string | null
          f_table_name: unknown
          f_table_schema: unknown
          srid: number | null
          type: string | null
        }
        ComputedFields: never
        Insert: {
          coord_dimension?: number | null
          f_geometry_column?: unknown
          f_table_catalog?: string | null
          f_table_name?: unknown
          f_table_schema?: unknown
          srid?: number | null
          type?: string | null
        }
        Update: {
          coord_dimension?: number | null
          f_geometry_column?: unknown
          f_table_catalog?: string | null
          f_table_name?: unknown
          f_table_schema?: unknown
          srid?: number | null
          type?: string | null
        }
        Relationships: []
      }
      v_submarket_stats: {
        Row: {
          max_psf: number | null
          median_psf: number | null
          min_psf: number | null
          n: number | null
          n_level1_verified: number | null
          submarket: string | null
          year: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_transaction_verification: {
        Row: {
          best_level: number | null
          transaction_id: string | null
          verification_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      _postgis_deprecate: {
        Args: { newname: string; oldname: string; version: string }
        Returns: undefined
      }
      _postgis_index_extent: {
        Args: { col: string; tbl: unknown }
        Returns: unknown
      }
      _postgis_pgsql_version: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      _postgis_scripts_pgsql_version: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      _postgis_selectivity: {
        Args: { att_name: string; geom: unknown; mode?: string; tbl: unknown }
        Returns: number
      }
      _postgis_stats: {
        Args: { ""?: string; att_name: string; tbl: unknown }
        Returns: string
      }
      _st_3dintersects: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_contains: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_containsproperly: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_coveredby:
        | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      _st_covers:
        | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      _st_crosses: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_dwithin: {
        Args: {
          geog1: unknown
          geog2: unknown
          tolerance: number
          use_spheroid?: boolean
        }
        Returns: boolean
      }
      _st_equals: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      _st_intersects: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_linecrossingdirection: {
        Args: { line1: unknown; line2: unknown }
        Returns: number
      }
      _st_longestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      _st_maxdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      _st_orderingequals: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_overlaps: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_sortablehash: { Args: { geom: unknown }; Returns: number }
      _st_touches: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_voronoi: {
        Args: {
          clip?: unknown
          g1: unknown
          return_polygons?: boolean
          tolerance?: number
        }
        Returns: unknown
      }
      _st_within: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      addauth: { Args: { "": string }; Returns: boolean }
      addgeometrycolumn:
        | {
            Args: {
              catalog_name: string
              column_name: string
              new_dim: number
              new_srid_in: number
              new_type: string
              schema_name: string
              table_name: string
              use_typmod?: boolean
            }
            Returns: string
          }
        | {
            Args: {
              column_name: string
              new_dim: number
              new_srid: number
              new_type: string
              schema_name: string
              table_name: string
              use_typmod?: boolean
            }
            Returns: string
          }
        | {
            Args: {
              column_name: string
              new_dim: number
              new_srid: number
              new_type: string
              table_name: string
              use_typmod?: boolean
            }
            Returns: string
          }
      disablelongtransactions: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      dropgeometrycolumn:
        | {
            Args: {
              catalog_name: string
              column_name: string
              schema_name: string
              table_name: string
            }
            Returns: string
          }
        | {
            Args: {
              column_name: string
              schema_name: string
              table_name: string
            }
            Returns: string
          }
        | { Args: { column_name: string; table_name: string }; Returns: string }
      dropgeometrytable:
        | {
            Args: {
              catalog_name: string
              schema_name: string
              table_name: string
            }
            Returns: string
          }
        | { Args: { schema_name: string; table_name: string }; Returns: string }
        | { Args: { table_name: string }; Returns: string }
      enablelongtransactions: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      equals: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      geometry: { Args: { "": string }; Returns: unknown }
      geometry_above: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_below: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_cmp: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      geometry_contained_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_contains: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_contains_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_distance_box: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      geometry_distance_centroid: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      geometry_eq: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_ge: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_gt: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_le: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_left: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_lt: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overabove: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overbelow: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overlaps: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overlaps_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overleft: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overright: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_right: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_same: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_same_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_within: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geomfromewkt: { Args: { "": string }; Returns: unknown }
      gettransactionid: { Args: Record<PropertyKey, never>; Returns: unknown }
      longtransactionsenabled: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      populate_geometry_columns:
        | { Args: { tbl_oid: unknown; use_typmod?: boolean }; Returns: number }
        | { Args: { use_typmod?: boolean }; Returns: string }
      postgis_constraint_dims: {
        Args: { geomcolumn: string; geomschema: string; geomtable: string }
        Returns: number
      }
      postgis_constraint_srid: {
        Args: { geomcolumn: string; geomschema: string; geomtable: string }
        Returns: number
      }
      postgis_constraint_type: {
        Args: { geomcolumn: string; geomschema: string; geomtable: string }
        Returns: string
      }
      postgis_extensions_upgrade: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_full_version: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_geos_version: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_lib_build_date: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_lib_revision: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_lib_version: { Args: Record<PropertyKey, never>; Returns: string }
      postgis_libjson_version: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_liblwgeom_version: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_libprotobuf_version: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_libxml_version: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_proj_version: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_scripts_build_date: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_scripts_installed: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_scripts_released: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      postgis_svn_version: { Args: Record<PropertyKey, never>; Returns: string }
      postgis_type_name: {
        Args: {
          coord_dimension: number
          geomname: string
          use_new_name?: boolean
        }
        Returns: string
      }
      postgis_version: { Args: Record<PropertyKey, never>; Returns: string }
      postgis_wagyu_version: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      st_3dclosestpoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_3ddistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_3dintersects: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_3dlongestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_3dmakebox: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_3dmaxdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_3dshortestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_addpoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_angle:
        | { Args: { line1: unknown; line2: unknown }; Returns: number }
        | {
            Args: { pt1: unknown; pt2: unknown; pt3: unknown; pt4?: unknown }
            Returns: number
          }
      st_area:
        | { Args: { geog: unknown; use_spheroid?: boolean }; Returns: number }
        | { Args: { "": string }; Returns: number }
      st_asencodedpolyline: {
        Args: { geom: unknown; nprecision?: number }
        Returns: string
      }
      st_asewkt: { Args: { "": string }; Returns: string }
      st_asgeojson:
        | {
            Args: { geog: unknown; maxdecimaldigits?: number; options?: number }
            Returns: string
          }
        | {
            Args: { geom: unknown; maxdecimaldigits?: number; options?: number }
            Returns: string
          }
        | {
            Args: {
              geom_column?: string
              maxdecimaldigits?: number
              pretty_bool?: boolean
              r: Record<string, unknown>
            }
            Returns: string
          }
        | { Args: { "": string }; Returns: string }
      st_asgml:
        | {
            Args: {
              geog: unknown
              id?: string
              maxdecimaldigits?: number
              nprefix?: string
              options?: number
            }
            Returns: string
          }
        | {
            Args: { geom: unknown; maxdecimaldigits?: number; options?: number }
            Returns: string
          }
        | { Args: { "": string }; Returns: string }
        | {
            Args: {
              geog: unknown
              id?: string
              maxdecimaldigits?: number
              nprefix?: string
              options?: number
              version: number
            }
            Returns: string
          }
        | {
            Args: {
              geom: unknown
              id?: string
              maxdecimaldigits?: number
              nprefix?: string
              options?: number
              version: number
            }
            Returns: string
          }
      st_askml:
        | {
            Args: { geog: unknown; maxdecimaldigits?: number; nprefix?: string }
            Returns: string
          }
        | {
            Args: { geom: unknown; maxdecimaldigits?: number; nprefix?: string }
            Returns: string
          }
        | { Args: { "": string }; Returns: string }
      st_aslatlontext: {
        Args: { geom: unknown; tmpl?: string }
        Returns: string
      }
      st_asmarc21: { Args: { format?: string; geom: unknown }; Returns: string }
      st_asmvtgeom: {
        Args: {
          bounds: unknown
          buffer?: number
          clip_geom?: boolean
          extent?: number
          geom: unknown
        }
        Returns: unknown
      }
      st_assvg:
        | {
            Args: { geog: unknown; maxdecimaldigits?: number; rel?: number }
            Returns: string
          }
        | {
            Args: { geom: unknown; maxdecimaldigits?: number; rel?: number }
            Returns: string
          }
        | { Args: { "": string }; Returns: string }
      st_astext: { Args: { "": string }; Returns: string }
      st_astwkb:
        | {
            Args: {
              geom: unknown
              prec?: number
              prec_m?: number
              prec_z?: number
              with_boxes?: boolean
              with_sizes?: boolean
            }
            Returns: string
          }
        | {
            Args: {
              geom: unknown[]
              ids: number[]
              prec?: number
              prec_m?: number
              prec_z?: number
              with_boxes?: boolean
              with_sizes?: boolean
            }
            Returns: string
          }
      st_asx3d: {
        Args: { geom: unknown; maxdecimaldigits?: number; options?: number }
        Returns: string
      }
      st_azimuth:
        | { Args: { geog1: unknown; geog2: unknown }; Returns: number }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: number }
      st_boundingdiagonal: {
        Args: { fits?: boolean; geom: unknown }
        Returns: unknown
      }
      st_buffer:
        | {
            Args: { geom: unknown; options?: string; radius: number }
            Returns: unknown
          }
        | {
            Args: { geom: unknown; quadsegs: number; radius: number }
            Returns: unknown
          }
      st_centroid: { Args: { "": string }; Returns: unknown }
      st_clipbybox2d: {
        Args: { box: unknown; geom: unknown }
        Returns: unknown
      }
      st_closestpoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_collect: { Args: { geom1: unknown; geom2: unknown }; Returns: unknown }
      st_concavehull: {
        Args: {
          param_allow_holes?: boolean
          param_geom: unknown
          param_pctconvex: number
        }
        Returns: unknown
      }
      st_contains: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_containsproperly: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_coorddim: { Args: { geometry: unknown }; Returns: number }
      st_coveredby:
        | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_covers:
        | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_crosses: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_curvetoline: {
        Args: { flags?: number; geom: unknown; tol?: number; toltype?: number }
        Returns: unknown
      }
      st_delaunaytriangles: {
        Args: { flags?: number; g1: unknown; tolerance?: number }
        Returns: unknown
      }
      st_difference: {
        Args: { geom1: unknown; geom2: unknown; gridsize?: number }
        Returns: unknown
      }
      st_disjoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_distance:
        | {
            Args: { geog1: unknown; geog2: unknown; use_spheroid?: boolean }
            Returns: number
          }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: number }
      st_distancesphere:
        | { Args: { geom1: unknown; geom2: unknown }; Returns: number }
        | {
            Args: { geom1: unknown; geom2: unknown; radius: number }
            Returns: number
          }
      st_distancespheroid: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_dwithin: {
        Args: {
          geog1: unknown
          geog2: unknown
          tolerance: number
          use_spheroid?: boolean
        }
        Returns: boolean
      }
      st_equals: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_expand:
        | { Args: { box: unknown; dx: number; dy: number }; Returns: unknown }
        | {
            Args: { box: unknown; dx: number; dy: number; dz?: number }
            Returns: unknown
          }
        | {
            Args: {
              dm?: number
              dx: number
              dy: number
              dz?: number
              geom: unknown
            }
            Returns: unknown
          }
      st_force3d: { Args: { geom: unknown; zvalue?: number }; Returns: unknown }
      st_force3dm: {
        Args: { geom: unknown; mvalue?: number }
        Returns: unknown
      }
      st_force3dz: {
        Args: { geom: unknown; zvalue?: number }
        Returns: unknown
      }
      st_force4d: {
        Args: { geom: unknown; mvalue?: number; zvalue?: number }
        Returns: unknown
      }
      st_generatepoints:
        | { Args: { area: unknown; npoints: number }; Returns: unknown }
        | {
            Args: { area: unknown; npoints: number; seed: number }
            Returns: unknown
          }
      st_geogfromtext: { Args: { "": string }; Returns: unknown }
      st_geographyfromtext: { Args: { "": string }; Returns: unknown }
      st_geohash:
        | { Args: { geog: unknown; maxchars?: number }; Returns: string }
        | { Args: { geom: unknown; maxchars?: number }; Returns: string }
      st_geomcollfromtext: { Args: { "": string }; Returns: unknown }
      st_geometricmedian: {
        Args: {
          fail_if_not_converged?: boolean
          g: unknown
          max_iter?: number
          tolerance?: number
        }
        Returns: unknown
      }
      st_geometryfromtext: { Args: { "": string }; Returns: unknown }
      st_geomfromewkt: { Args: { "": string }; Returns: unknown }
      st_geomfromgeojson:
        | { Args: { "": Json }; Returns: unknown }
        | { Args: { "": Json }; Returns: unknown }
        | { Args: { "": string }; Returns: unknown }
      st_geomfromgml: { Args: { "": string }; Returns: unknown }
      st_geomfromkml: { Args: { "": string }; Returns: unknown }
      st_geomfrommarc21: { Args: { marc21xml: string }; Returns: unknown }
      st_geomfromtext: { Args: { "": string }; Returns: unknown }
      st_gmltosql: { Args: { "": string }; Returns: unknown }
      st_hasarc: { Args: { geometry: unknown }; Returns: boolean }
      st_hausdorffdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_hexagon: {
        Args: { cell_i: number; cell_j: number; origin?: unknown; size: number }
        Returns: unknown
      }
      st_hexagongrid: {
        Args: { bounds: unknown; size: number }
        Returns: Record<string, unknown>[]
      }
      st_interpolatepoint: {
        Args: { line: unknown; point: unknown }
        Returns: number
      }
      st_intersection: {
        Args: { geom1: unknown; geom2: unknown; gridsize?: number }
        Returns: unknown
      }
      st_intersects:
        | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_isvaliddetail: {
        Args: { flags?: number; geom: unknown }
        Returns: Database["public"]["CompositeTypes"]["valid_detail"]
        SetofOptions: {
          from: "*"
          to: "valid_detail"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      st_length:
        | { Args: { geog: unknown; use_spheroid?: boolean }; Returns: number }
        | { Args: { "": string }; Returns: number }
      st_letters: { Args: { font?: Json; letters: string }; Returns: unknown }
      st_linecrossingdirection: {
        Args: { line1: unknown; line2: unknown }
        Returns: number
      }
      st_linefromencodedpolyline: {
        Args: { nprecision?: number; txtin: string }
        Returns: unknown
      }
      st_linefromtext: { Args: { "": string }; Returns: unknown }
      st_linelocatepoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_linetocurve: { Args: { geometry: unknown }; Returns: unknown }
      st_locatealong: {
        Args: { geometry: unknown; leftrightoffset?: number; measure: number }
        Returns: unknown
      }
      st_locatebetween: {
        Args: {
          frommeasure: number
          geometry: unknown
          leftrightoffset?: number
          tomeasure: number
        }
        Returns: unknown
      }
      st_locatebetweenelevations: {
        Args: { fromelevation: number; geometry: unknown; toelevation: number }
        Returns: unknown
      }
      st_longestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_makebox2d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_makeline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_makevalid: {
        Args: { geom: unknown; params: string }
        Returns: unknown
      }
      st_maxdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_minimumboundingcircle: {
        Args: { inputgeom: unknown; segs_per_quarter?: number }
        Returns: unknown
      }
      st_mlinefromtext: { Args: { "": string }; Returns: unknown }
      st_mpointfromtext: { Args: { "": string }; Returns: unknown }
      st_mpolyfromtext: { Args: { "": string }; Returns: unknown }
      st_multilinestringfromtext: { Args: { "": string }; Returns: unknown }
      st_multipointfromtext: { Args: { "": string }; Returns: unknown }
      st_multipolygonfromtext: { Args: { "": string }; Returns: unknown }
      st_node: { Args: { g: unknown }; Returns: unknown }
      st_normalize: { Args: { geom: unknown }; Returns: unknown }
      st_offsetcurve: {
        Args: { distance: number; line: unknown; params?: string }
        Returns: unknown
      }
      st_orderingequals: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_overlaps: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_perimeter: {
        Args: { geog: unknown; use_spheroid?: boolean }
        Returns: number
      }
      st_pointfromtext: { Args: { "": string }; Returns: unknown }
      st_pointm: {
        Args: {
          mcoordinate: number
          srid?: number
          xcoordinate: number
          ycoordinate: number
        }
        Returns: unknown
      }
      st_pointz: {
        Args: {
          srid?: number
          xcoordinate: number
          ycoordinate: number
          zcoordinate: number
        }
        Returns: unknown
      }
      st_pointzm: {
        Args: {
          mcoordinate: number
          srid?: number
          xcoordinate: number
          ycoordinate: number
          zcoordinate: number
        }
        Returns: unknown
      }
      st_polyfromtext: { Args: { "": string }; Returns: unknown }
      st_polygonfromtext: { Args: { "": string }; Returns: unknown }
      st_project: {
        Args: { azimuth: number; distance: number; geog: unknown }
        Returns: unknown
      }
      st_quantizecoordinates: {
        Args: {
          g: unknown
          prec_m?: number
          prec_x: number
          prec_y?: number
          prec_z?: number
        }
        Returns: unknown
      }
      st_reduceprecision: {
        Args: { geom: unknown; gridsize: number }
        Returns: unknown
      }
      st_relate: { Args: { geom1: unknown; geom2: unknown }; Returns: string }
      st_removerepeatedpoints: {
        Args: { geom: unknown; tolerance?: number }
        Returns: unknown
      }
      st_segmentize: {
        Args: { geog: unknown; max_segment_length: number }
        Returns: unknown
      }
      st_setsrid:
        | { Args: { geog: unknown; srid: number }; Returns: unknown }
        | { Args: { geom: unknown; srid: number }; Returns: unknown }
      st_sharedpaths: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_shortestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_simplifypolygonhull: {
        Args: { geom: unknown; is_outer?: boolean; vertex_fraction: number }
        Returns: unknown
      }
      st_split: { Args: { geom1: unknown; geom2: unknown }; Returns: unknown }
      st_square: {
        Args: { cell_i: number; cell_j: number; origin?: unknown; size: number }
        Returns: unknown
      }
      st_squaregrid: {
        Args: { bounds: unknown; size: number }
        Returns: Record<string, unknown>[]
      }
      st_srid:
        | { Args: { geog: unknown }; Returns: number }
        | { Args: { geom: unknown }; Returns: number }
      st_subdivide: {
        Args: { geom: unknown; gridsize?: number; maxvertices?: number }
        Returns: unknown[]
      }
      st_swapordinates: {
        Args: { geom: unknown; ords: unknown }
        Returns: unknown
      }
      st_symdifference: {
        Args: { geom1: unknown; geom2: unknown; gridsize?: number }
        Returns: unknown
      }
      st_symmetricdifference: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_tileenvelope: {
        Args: {
          bounds?: unknown
          margin?: number
          x: number
          y: number
          zoom: number
        }
        Returns: unknown
      }
      st_touches: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_transform:
        | {
            Args: { from_proj: string; geom: unknown; to_proj: string }
            Returns: unknown
          }
        | {
            Args: { from_proj: string; geom: unknown; to_srid: number }
            Returns: unknown
          }
        | { Args: { geom: unknown; to_proj: string }; Returns: unknown }
      st_triangulatepolygon: { Args: { g1: unknown }; Returns: unknown }
      st_union:
        | { Args: { geom1: unknown; geom2: unknown }; Returns: unknown }
        | {
            Args: { geom1: unknown; geom2: unknown; gridsize: number }
            Returns: unknown
          }
      st_voronoilines: {
        Args: { extend_to?: unknown; g1: unknown; tolerance?: number }
        Returns: unknown
      }
      st_voronoipolygons: {
        Args: { extend_to?: unknown; g1: unknown; tolerance?: number }
        Returns: unknown
      }
      st_within: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_wkbtosql: { Args: { wkb: string }; Returns: unknown }
      st_wkttosql: { Args: { "": string }; Returns: unknown }
      st_wrapx: {
        Args: { geom: unknown; move: number; wrap: number }
        Returns: unknown
      }
      unlockrows: { Args: { "": string }; Returns: number }
      updategeometrysrid: {
        Args: {
          catalogn_name: string
          column_name: string
          new_srid_in: number
          schema_name: string
          table_name: string
        }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      geometry_dump: {
        path: number[] | null
        geom: unknown
      }
      valid_detail: {
        valid: boolean | null
        reason: string | null
        location: unknown
      }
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
