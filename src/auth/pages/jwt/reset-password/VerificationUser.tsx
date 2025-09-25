import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toAbsoluteUrl } from '@/utils';
import { useLayout } from '@/providers';
import { useApi } from '@/hooks';
import { COMMON_VERIFY_USER_TOKEN } from '@/config/api';

const VerificationUser = () => {
  const { currentLayout } = useLayout();
  const { request } = useApi();
  const navigate = useNavigate();

  const token = new URLSearchParams(window.location.search).get('token');
  const [verifyUser, setVerifyUser] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const doVerify = async () => {
      if (!token) {
        setVerifyUser(false);
        setLoading(false);
        return;
      }

      try {
        const response = await request(`${COMMON_VERIFY_USER_TOKEN}/${token}`, {
          method: 'GET',
          withAuth: false
        });

        // Delay verifikasi 2 detik untuk UX
        await new Promise((resolve) => setTimeout(resolve, 2000));

        if (!response?.data) {
          setVerifyUser(false);

        } else {
          setVerifyUser(true);
        }
      } catch (error) {
        console.error(error);
        setVerifyUser(false);
      } finally {
        setLoading(false);
      }
    };

    doVerify();
  }, [token, request]);

  // Countdown redirect saat sukses
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (verifyUser === true) {
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev === 1) {
            clearInterval(timer);
            navigate('/auth/login');
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [verifyUser, navigate]);

  return (
    <div className="card max-w-[440px] w-full">
      <div className="card-body p-10">
        <div className="flex justify-center mb-5">
          <img
            src={toAbsoluteUrl('/media/illustrations/32.svg')}
            className="dark:hidden max-h-[180px]"
            alt="verification"
          />
          <img
            src={toAbsoluteUrl('/media/illustrations/32-dark.svg')}
            className="light:hidden max-h-[180px]"
            alt="verification-dark"
          />
        </div>

        {loading ? (
          <div className="text-center text-gray-600">Verifying your account, please wait...</div>
        ) : verifyUser === true ? (
          <>
            <h3 className="text-lg font-medium text-gray-900 text-center mb-4">
              Your account is successfully verified
            </h3>
            <div className="text-2sm text-center text-gray-700 mb-7.5">
              You can now sign in to your account.
              <br />
              Redirecting in <strong>{countdown}</strong> seconds...
            </div>
            <div className="flex justify-center">
              <Link
                to={
                  currentLayout?.name === 'auth-branded'
                    ? '/auth/login'
                    : '/auth/classic/login'
                }
                className="btn btn-success"
              >
                Sign in now
              </Link>
            </div>
          </>
        ) : (
          <>
            <h3 className="text-lg font-medium text-red-600 text-center mb-4">
              Verification failed
            </h3>
            <div className="text-2sm text-center text-gray-700 mb-7.5">
              Your verification link may be invalid or already verified.
              <br />
              Please check your email again or request a new link.
            </div>
            <div className="flex justify-center gap-2">
              <Link
                to="/auth/check-email"
                className="btn btn-warning"
              >
                Request New Link
              </Link>
              <Link
                to={
                  currentLayout?.name === 'auth-branded'
                    ? '/auth/login'
                    : '/auth/classic/login'
                }
                className="btn btn-secondary"
              >
                Back to Login
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export { VerificationUser };
