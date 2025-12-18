// Core Enums
export enum EmployeeTypeEnum {
    FTE = 'FTE',
    CONTRACTOR = 'CONTRACTOR'
}

export enum EmployeeModeEnum {
    ONSITE_HYBRID = 'ONSITE_HYBRID',
    ONSITE_WFH = 'ONSITE_WFH',
    ONSITE_OFFICE = 'ONSITE_OFFICE',
    OFFSHORE_HYBRID = 'OFFSHORE_HYBRID',
    OFFSHORE_WFH = 'OFFSHORE_WFH',
    OFFSHORE_OFFICE = 'OFFSHORE_OFFICE'
}

export enum BandEnum {
    _1 = '_1',
    _2 = '_2',
    _3 = '_3',
    _4 = '_4',
    _5 = '_5'
}

// Sub-Entity DTOs
export interface EducationDTO {
    id?: number;
    degree: string;
    passoutYear: string;
    percentage: string;
}

export interface HikeDTO {
    id?: number;
    oldSalary: number;
    newSalary: number;
    hikePercentage: number;
    hikeDate: string;
    reason: string;
}

export interface SkillDTO {
    id?: number;
    name: string;
}

export interface TitleDTO {
    id?: number;
    name: string;
}

export interface PositionDTO {
    id?: number;
    title: string;
}

export interface VendorPODTO {
    id?: number;
    startDate: string;
    endDate: string;
    net: number;
    discount: number;
}

export interface VendorDTO {
    id?: number;
    name: string;
    number: string;
    city: string;
    state: string;
    country: string;
    purchaseOrders?: VendorPODTO[];
}

export interface SowDTO {
    id?: number;
    positionName: string;
    department: string;
    year: string;
    position?: PositionDTO;
}

// Main Employee DTO
export interface EmployeeDTO {
    id: number;
    firstName: string;
    middleName?: string;
    lastName: string;

    // Low-level IDs or Enum values
    employeeType: EmployeeTypeEnum;
    employeeMode: EmployeeModeEnum;
    band: BandEnum;

    // Relationships
    title?: TitleDTO;
    education?: EducationDTO; // OneToOne
    hikes?: HikeDTO[];        // OneToMany
    skills?: SkillDTO[];      // OneToMany

    // Contextual/Assignment Info (Project/SOW)
    currentSow?: SowDTO;
    assignedVendor?: VendorDTO;

    // UI Helpers
    workLocation?: string;
    email?: string;
    mobileNumber?: string;
    startDate?: string;
}
