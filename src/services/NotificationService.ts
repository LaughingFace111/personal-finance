import * as Notifications from 'expo-notifications';

import type { Account } from '../types/finance';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true
  })
});

export const scheduleBillingReminders = async (accounts: Account[]) => {
  await Notifications.requestPermissionsAsync();

  for (const account of accounts) {
    if (!account.billingDay || !account.repaymentDay) continue;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: `${account.name} 账单日提醒`,
        body: `今天是账单日，记得核对消费明细。`
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
        repeats: true,
        day: account.billingDay,
        hour: 10,
        minute: 0
      }
    });

    await Notifications.scheduleNotificationAsync({
      content: {
        title: `${account.name} 还款日提醒`,
        body: `今天是还款日，避免逾期。`
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
        repeats: true,
        day: account.repaymentDay,
        hour: 10,
        minute: 0
      }
    });
  }
};
