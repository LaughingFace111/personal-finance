import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';

import { centsToYuan } from '../utils/money';
import { batchInsertImportedTransactions } from '../db/repository';

import type { StagingTransaction, TransactionRecord } from '../types/finance';

type Props = {
  accountId: string;
  rows: StagingTransaction[];
};

export const StagingArea = ({ accountId, rows }: Props) => {
  const confirmImport = async () => {
    const now = new Date().toISOString();
    const payload: TransactionRecord[] = rows.map((row) => ({
      id: row.id,
      accountId,
      categoryId: row.inferredCategoryId,
      type: 'expense',
      amountCents: row.amountCents,
      feeCents: 0,
      merchantName: row.merchant,
      note: row.memo,
      transactedAt: row.occurredAt,
      source: 'import',
      createdAt: now,
      updatedAt: now
    }));

    await batchInsertImportedTransactions(payload);
  };

  return (
    <View style={styles.container}>
      <FlashList
        data={rows}
        estimatedItemSize={64}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.item, !item.inferredCategoryId && styles.unmatched]}>
            <Text style={styles.title}>{item.merchant}</Text>
            <Text>¥{centsToYuan(item.amountCents)}</Text>
            <Text>{item.inferredCategoryId ?? '待手动分类'}</Text>
          </View>
        )}
      />
      <Pressable style={styles.button} onPress={confirmImport}>
        <Text style={styles.buttonText}>确认批量入库</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  item: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#ddd',
    padding: 12,
    gap: 4
  },
  unmatched: { backgroundColor: '#FFF4CE' },
  title: { fontWeight: '600' },
  button: {
    margin: 12,
    borderRadius: 10,
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    alignItems: 'center'
  },
  buttonText: { color: '#fff', fontWeight: '700' }
});
