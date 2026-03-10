import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { migrate } from './src/db/client';
import { SafeScreen } from './src/components/SafeScreen';
import { MonthlyBar, CategoryPie } from './src/components/FinanceCharts';
import { StagingArea } from './src/components/StagingArea';
import { parseBillCsv } from './src/services/ImportService';
import { scheduleBillingReminders } from './src/services/NotificationService';
import { exportTransactionsAsCsv } from './src/services/ExportService';
import { PrivacyShield } from './src/security/PrivacyShield';
import { useAppLock } from './src/security/useAppLock';

import type { StagingTransaction } from './src/types/finance';

const mockCsv = `merchant,amount,occurredAt,memo
滴滴出行,35.20,2026-01-10,通勤
星巴克,42.00,2026-01-10,咖啡
UNKNOWN SHOP,11.88,2026-01-11,未知支出`;

export default function App() {
  const [stagingRows, setStagingRows] = useState<StagingTransaction[]>([]);
  useAppLock();

  useEffect(() => {
    (async () => {
      await migrate();
      setStagingRows(await parseBillCsv(mockCsv));
      await scheduleBillingReminders([
        {
          id: 'acc_credit_1',
          name: '招商信用卡',
          type: 'credit',
          currency: 'CNY',
          balanceCents: 0,
          creditLimitCents: 300000,
          availableCreditCents: 280000,
          billingDay: 8,
          repaymentDay: 25,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ]);
    })();
  }, []);

  const pieData = useMemo(
    () => [
      { name: '餐饮', amountYuan: 2000, color: '#EF4444', legendFontColor: '#0F172A', legendFontSize: 12 },
      { name: '交通', amountYuan: 800, color: '#3B82F6', legendFontColor: '#0F172A', legendFontSize: 12 },
      { name: '购物', amountYuan: 1200, color: '#8B5CF6', legendFontColor: '#0F172A', legendFontSize: 12 }
    ],
    []
  );

  return (
    <PrivacyShield>
      <SafeScreen>
        <ScrollView>
          <Text style={{ fontSize: 20, fontWeight: '700', marginVertical: 12 }}>本地优先财务 App 架构示例</Text>
          <MonthlyBar
            data={{
              labels: ['1月', '2月', '3月', '4月'],
              incomeCents: [180000, 200000, 190000, 205000],
              expenseCents: [95000, 112000, 101500, 130000]
            }}
          />
          <View style={{ marginVertical: 12 }}>
            <CategoryPie data={pieData} />
          </View>
          <Text style={{ fontWeight: '600', marginBottom: 8 }}>账单导入暂存区（确认后批量入库）</Text>
          <View style={{ height: 300 }}>
            <StagingArea accountId="acc_credit_1" rows={stagingRows} />
          </View>
          <Text onPress={exportTransactionsAsCsv} style={{ color: '#2563EB', marginTop: 12 }}>
            导出 CSV 备份
          </Text>
        </ScrollView>
      </SafeScreen>
    </PrivacyShield>
  );
}
