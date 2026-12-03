// app/composables/useSwal.ts
import Swal from 'sweetalert2';

export const useSwal = () => {
  // Clinical White & Azure Blue styled SweetAlert instance
  const clinicalSwal = Swal.mixin({
    customClass: {
      popup: 'pharmago-swal-popup',
      title: 'pharmago-swal-title',
      htmlContainer: 'pharmago-swal-html',
      confirmButton: 'pharmago-swal-btn-primary',
      cancelButton: 'pharmago-swal-btn-secondary',
      denyButton: 'pharmago-swal-btn-danger',
    },
    buttonsStyling: false,
    showClass: {
      popup: 'animate__animated animate__fadeInDown animate__faster',
    },
    hideClass: {
      popup: 'animate__animated animate__fadeOutUp animate__faster',
    },
  });

  const toast = (title: string, icon: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    return Swal.fire({
      title,
      icon,
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        popup: 'pharmago-toast-popup',
        title: 'pharmago-toast-title',
      },
    });
  };

  const alertSuccess = (title: string, text: string = '') => {
    return clinicalSwal.fire({
      icon: 'success',
      title,
      text,
      confirmButtonText: 'ตกลง',
      iconColor: '#059669',
    });
  };

  const alertError = (title: string, text: string = '') => {
    return clinicalSwal.fire({
      icon: 'error',
      title,
      text,
      confirmButtonText: 'ตกลง',
      iconColor: '#dc2626',
    });
  };

  const alertWarning = (title: string, text: string = '') => {
    return clinicalSwal.fire({
      icon: 'warning',
      title,
      text,
      confirmButtonText: 'เข้าใจแล้ว',
      iconColor: '#d97706',
    });
  };

  const alertInfo = (title: string, text: string = '') => {
    return clinicalSwal.fire({
      icon: 'info',
      title,
      text,
      confirmButtonText: 'ตกลง',
      iconColor: '#2563eb',
    });
  };

  const confirmAction = async (options: {
    title: string;
    text?: string;
    confirmButtonText?: string;
    cancelButtonText?: string;
    icon?: 'warning' | 'question' | 'info';
    isDanger?: boolean;
  }): Promise<boolean> => {
    const res = await clinicalSwal.fire({
      title: options.title,
      text: options.text || '',
      icon: options.icon || (options.isDanger ? 'warning' : 'question'),
      showCancelButton: true,
      confirmButtonText: options.confirmButtonText || 'ยืนยัน',
      cancelButtonText: options.cancelButtonText || 'ยกเลิก',
      reverseButtons: true,
      customClass: {
        popup: 'pharmago-swal-popup',
        title: 'pharmago-swal-title',
        htmlContainer: 'pharmago-swal-html',
        confirmButton: options.isDanger ? 'pharmago-swal-btn-danger' : 'pharmago-swal-btn-primary',
        cancelButton: 'pharmago-swal-btn-secondary',
      },
      buttonsStyling: false,
    });

    return res.isConfirmed;
  };

  return {
    swal: clinicalSwal,
    toast,
    alertSuccess,
    alertError,
    alertWarning,
    alertInfo,
    confirmAction,
  };
};
