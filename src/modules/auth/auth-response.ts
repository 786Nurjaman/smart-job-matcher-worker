import type { IResponseMessage } from '../../core/interfaces';

export const responseMessage: IResponseMessage = {
  login: {
    success: 'Login succeeded',
    notFound: 'Entered wrong email address',
    invalidCredentials: 'Entered Password is wrong',
    blocked: 'Your account has been blocked. Please contact support.',
    superAdminOnly: 'You are not allowed to login',
  },

  logout: {
    success: 'Logged out successfully',
    notFound: 'Invalid user',
  },

  validateUser: {
    invalidCredentials: 'The login credentials are invalid',
    notFound: 'Invalid user',
    success: 'Token is valid',
  },

  changePassword: {
    notFound: 'Invalid user',
    invalidPassword: 'Current password is incorrect',
    success: 'Password changed successfully',
  },

  forgotPassword: {
    success:
      'Email has been sent to you with instructions on how to create a new password',
    notFound: 'Invalid email or email is not registered',
    ownerOnly: 'You are not allowed to reset password',
  },

  resetPassword: {
    notFound: 'Invalid token',
    expired: 'Token has expired. Please request a new password reset link.',
    success: 'Password reset successfully',
    samePassword: 'New password cannot be the same as the old password',
  },

  checkForgotPasswordSecurityKey: {
    success: 'Link is valid',
    invalid: 'Invalid link',
    expired: 'Link has expired. Please request a new password reset link.',
  },
};
