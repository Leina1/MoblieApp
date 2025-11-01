/**
 * ========================================
 * MICROSOFT AUTHENTICATION LIBRARY (MSAL) CONFIG
 * ========================================
 * Config cho Microsoft OAuth login
 *
 * Cách sử dụng:
 * import { msalConfig, loginRequest, graphConfig } from '../config/msalConfig';
 */

import { MSAL_CLIENT_ID, MSAL_TENANT_ID, MSAL_REDIRECT_URI } from '@env';

// ========================================
// MSAL CONFIGURATION
// ========================================
export const msalConfig = {
  auth: {
    // Client ID từ Azure App Registration
    clientId: MSAL_CLIENT_ID,

    // Authority URL (tenant-specific hoặc 'common' cho multi-tenant)
    authority: `https://login.microsoftonline.com/${MSAL_TENANT_ID || 'common'}`,

    // Redirect URI (phải match với Azure App Registration)
    redirectUri: MSAL_REDIRECT_URI || 'msauth://vn.enghexteam.enghex/signature_hash',

    // Post logout redirect URI
    postLogoutRedirectUri: MSAL_REDIRECT_URI,
  },

  cache: {
    cacheLocation: 'localStorage', // 'localStorage' | 'sessionStorage'
    storeAuthStateInCookie: false, // Set to true for IE11/Edge issues
  },
};

// ========================================
// LOGIN REQUEST SCOPES
// ========================================
export const loginRequest = {
  scopes: [
    'openid',           // OpenID Connect
    'profile',          // User profile info
    'email',            // User email
    'User.Read',        // Read user profile from Microsoft Graph
  ],
};

// ========================================
// MICROSOFT GRAPH API SCOPES
// ========================================
export const graphScopes = {
  // User profile
  USER_READ: ['User.Read'],

  // User profile with photo
  USER_READ_PHOTO: ['User.Read', 'User.ReadBasic.All'],

  // Email
  MAIL_READ: ['Mail.Read'],
  MAIL_SEND: ['Mail.Send'],

  // Calendar
  CALENDAR_READ: ['Calendars.Read'],

  // Files (OneDrive)
  FILES_READ: ['Files.Read'],
};

// ========================================
// MICROSOFT GRAPH API CONFIG
// ========================================
export const graphConfig = {
  baseURL: 'https://graph.microsoft.com/v1.0',
  endpoints: {
    me: '/me',
    mePhoto: '/me/photo/$value',
    meProfile: '/me?$select=displayName,givenName,surname,mail,userPrincipalName',
  },
};

// ========================================
// B2C CONFIGURATION (Nếu dùng Azure AD B2C)
// ========================================
export const b2cPolicies = {
  names: {
    signUpSignIn: 'B2C_1_signupsignin',
    forgotPassword: 'B2C_1_reset',
    editProfile: 'B2C_1_edit_profile',
  },
  authorities: {
    signUpSignIn: {
      authority: `https://your-tenant.b2clogin.com/your-tenant.onmicrosoft.com/B2C_1_signupsignin`,
    },
    forgotPassword: {
      authority: `https://your-tenant.b2clogin.com/your-tenant.onmicrosoft.com/B2C_1_reset`,
    },
    editProfile: {
      authority: `https://your-tenant.b2clogin.com/your-tenant.onmicrosoft.com/B2C_1_edit_profile`,
    },
  },
  authorityDomain: 'your-tenant.b2clogin.com',
};

// ========================================
// ACCOUNT TYPES
// ========================================
export const ACCOUNT_TYPES = {
  AAD: 'AzureAD',           // Work/School accounts
  MSA: 'MSA',               // Personal Microsoft accounts
  B2C: 'B2C',               // Azure AD B2C accounts
};

// ========================================
// HELPER FUNCTIONS
// ========================================

/**
 * Get Microsoft Graph user profile
 */
export const getMicrosoftUserProfile = async (accessToken) => {
  try {
    const response = await fetch(
      `${graphConfig.baseURL}${graphConfig.endpoints.meProfile}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching Microsoft profile:', error);
    throw error;
  }
};

/**
 * Get Microsoft profile photo
 */
export const getMicrosoftPhoto = async (accessToken) => {
  try {
    const response = await fetch(
      `${graphConfig.baseURL}${graphConfig.endpoints.mePhoto}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      return null; // No photo available
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error('Error fetching Microsoft photo:', error);
    return null;
  }
};

/**
 * Format Microsoft account for display
 */
export const formatMicrosoftAccount = (account) => {
  return {
    id: account.homeAccountId,
    username: account.username,
    name: account.name,
    email: account.username,
    accountType: account.idTokenClaims?.tfp ? ACCOUNT_TYPES.B2C : ACCOUNT_TYPES.AAD,
    tenantId: account.tenantId,
  };
};

// ========================================
// VALIDATE CONFIG
// ========================================
const validateConfig = () => {
  if (!MSAL_CLIENT_ID || MSAL_CLIENT_ID === 'undefined') {
    console.warn('⚠️  MSAL Client ID is missing! Microsoft login will not work.');
    console.warn('📝 To set up:');
    console.warn('   1. Go to https://portal.azure.com');
    console.warn('   2. Register an app in Azure Active Directory');
    console.warn('   3. Add the Client ID to your .env file');
    return false;
  }

  if (!MSAL_REDIRECT_URI || MSAL_REDIRECT_URI === 'undefined') {
    console.warn('⚠️  MSAL Redirect URI is missing!');
    return false;
  }

  console.log('✅ MSAL config validated');
  return true;
};

validateConfig();

// ========================================
// EXPORT
// ========================================
export default {
  config: msalConfig,
  loginRequest,
  graphScopes,
  graphConfig,
  b2cPolicies,
};
