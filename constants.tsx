
import { Shift, Notification, Staff } from './types';

export const DEPARTMENTS = [
  'แผนกผู้ป่วยนอก (OPD)',
  'แผนกผู้ป่วยใน (IPD)',
  'แผนกฉุกเฉิน (ER)',
  'ห้องผ่าตัด (OR)',
  'แผนกไอซียู (ICU)'
];

export const USER_PROFILE = {
  name: 'สมศรี ใจดี',
  role: 'หัวหน้าพยาบาล',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5iuX54R9V8mgr7G_OKRYLEtO_K3ecjp8NqYSzsjFCcoOCeam0ccAh_-6-1D3wjnzJgPtFSRnTATxxZLqUTIK6krxGzlqD086pXlqSwzJJlt01HrsD4XIfq1ai4Fp54zt7fcfgxViNj6GvjBIG4zn5EhFhjKmCqNfj3-SBVVr5uz51XD6iif8pWBXZADeySp8bGwFgI-lqhxe0Uvy0RwOsT0Ox7X_7GW2BZP1CrRr9-j3Y4egBcOmsAO241c5xKztsr0NGZ3rgeKU'
};

export const INITIAL_STAFF: Staff[] = [
  {
    id: '1',
    name: 'กานดา รักษ์ดี',
    role: 'พยาบาลวิชาชีพชำนาญการ',
    department: 'แผนกผู้ป่วยนอก (OPD)',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7eVha3K_MXhVzIBngtyAAIFWPJPUq4-IYPTg2FpzYLXpQmspIb_YYoPz1slLc-M8bz8OgQCH6fjVajmf__Dp9YFZF7kVMtSE3opp3XqhqQ8tGxmv2OSdTTZySkxwOH6VFcf1EV8dPZDh-q1DnohE_-nEFf5Dc9SMyUP6Z6XSR2udzZdQTppyxcYOIq3Gyv8dTQVQu1ivi2WFbJZ-trY-DlX0zqKndLjplyOUwphSHhUDtq5mHpwHVg4IjVjUxsHxeS-EZNsuPZrI',
    availability: { unavailableDates: [5, 12], unavailableDaysOfWeek: [0] }
  },
  {
    id: '2',
    name: 'วิชัย ใจตรง',
    role: 'พยาบาลวิชาชีพ',
    department: 'แผนกผู้ป่วยใน (IPD)',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBL5t2gLrOBRQ0LL9uohda9lqaXuatWw6eduJ4oCr6yZuUm_3IjM78YM_ISHBVt6J_zPTD1tSI4PqvF6tQ5l_gWpSWAf-57arN0MlqQ3qINbtHwjKaUixB1izSEc9cs8NdiDxxfFXugFScOINDLDNACXBqZ8TwxYVW4-HyhjBQy5FWawmf1bjyixm0FUtqbaGiD080mJQmvFtCdQLpanvgrb7YTvU8sQ_LrKiStx0KN9jsy5jf0J3Ppqm-KUxRGc0TRtkNdMr-LNJs',
    availability: { unavailableDates: [1, 15, 20], unavailableDaysOfWeek: [6] }
  },
  {
    id: '3',
    name: 'นารี มีสุข',
    role: 'พยาบาลวิชาชีพ',
    department: 'แผนกฉุกเฉิน (ER)',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHlRHECFI2kwY8tRxPxmd1htVvBZIb4afUYQuxVm3SlEctLDo996bLgD_2pmKXfsRpO__O7LNEzJMUuBIFSVaElmOSDJ5MJK6yx_mN2ND36YeHBYQewHDMSwBUxkTwMmGrqB0mr15YHEYwHrkkdSVA-g2-0UWXyv42IBpMY5enuwIVE0NlP5LD4emKZuUDg4dA5J257GlScPUpamRPcthAnwgbyMGx1ymEcD4rJn3y1Ps8bcJq0yNa6xMVp3FFtbiNyCTCug9cW1Y',
    availability: { unavailableDates: [], unavailableDaysOfWeek: [1, 2] }
  },
  {
    id: '4',
    name: 'พรเทพ ชูแก้ว',
    role: 'พยาบาลวิชาชีพ',
    department: 'แผนกผู้ป่วยใน (IPD)',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_WkAxLUfSxwOC8Ui6lpxwD7-DgfpWj5fT5YiZGZxH5CTWWswee4WWQUs_v7WZflMpp553YW-1acO6mv2kGNHbl00StXRjnmLTAMEGBxzCLwNchiGXZJxFKxUC5ya8otskF94je9FNT78o8yjvwFvnXSBvvfCqdem1VSEFLEjSnpJcV27CKrho_eHkw6tFsHpv106Lg1GpcS7MLloACpcjXGgz9BYoh_NpBnpw03ZaUIlwqo_cJoRU3xk-6B2BSIEzhoQcYvIm6ZY',
    availability: { unavailableDates: [10], unavailableDaysOfWeek: [] }
  }
];

export const SHIFTS: Shift[] = [
  {
    id: '1',
    name: 'เวรเช้า',
    timeRange: '08:00 - 16:00',
    status: 'normal',
    count: 15,
    total: 15,
    color: 'emerald',
    staffAvatars: INITIAL_STAFF.map(s => s.avatarUrl).slice(0, 3)
  },
  {
    id: '2',
    name: 'เวรบ่าย',
    timeRange: '16:00 - 00:00',
    status: 'starting',
    count: 12,
    total: 12,
    color: 'blue',
    staffAvatars: INITIAL_STAFF.map(s => s.avatarUrl).slice(1, 3)
  },
  {
    id: '3',
    name: 'เวรดึก',
    timeRange: '00:00 - 08:00',
    status: 'urgent',
    count: 9,
    total: 10,
    color: 'red',
    staffAvatars: [INITIAL_STAFF[0].avatarUrl]
  }
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'คำขอแลกเวร: พยาบาลกานดา',
    description: 'ขอย้ายเวรเช้า วันที่ 25 ต.ค. เป็นเวรบ่าย',
    time: '10 นาทีที่แล้ว',
    type: 'info',
    icon: 'person_add'
  },
  {
    id: '2',
    title: 'แจ้งเตือน: เวรดึกขาดคน',
    description: 'เวรดึกวันที่ 26 ต.ค. ขาดพยาบาลวิชาชีพ 1 อัตรา',
    time: '1 ชั่วโมงที่แล้ว',
    type: 'warning',
    icon: 'warning'
  },
  {
    id: '3',
    title: 'อนุมัติคำขอลา: พยาบาลวิชัย',
    description: 'การลาพักร้อนได้รับการอนุมัติโดยระบบ',
    time: '3 ชั่วโมงที่แล้ว',
    type: 'success',
    icon: 'check_circle'
  }
];
