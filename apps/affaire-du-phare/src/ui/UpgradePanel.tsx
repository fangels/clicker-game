import { useStore } from 'zustand';
import { useTranslation } from 'react-i18next';
import {
  evaluateCondition,
  selectVisibleUpgrades,
  toDecimal,
  ZERO,
} from '@clicker-game/engine';
import { formatBigNumber } from '@clicker-game/ui-kit';
import { useGameStore } from '../state/context.js';
import styles from './UpgradePanel.module.css';

export const UpgradePanel = () => {
  const { t, i18n } = useTranslation();
  const store = useGameStore();
  const state = useStore(store, (s) => s.state);
  const defs = useStore(store, (s) => s.defs);
  const buy = useStore(store, (s) => s.buy);
  const upgrades = selectVisibleUpgrades(state, defs);

  if (upgrades.length === 0) {
    return <p className={styles.empty}>{t('ui:upgrades.empty')}</p>;
  }

  return (
    <ul className={styles.list}>
      {upgrades.map((u) => {
        const count = state.upgrades[u.id] ?? 0;
        const max =
          u.repeatable === true
            ? Number.POSITIVE_INFINITY
            : typeof u.repeatable === 'object'
              ? u.repeatable.max
              : 1;
        const maxed = count >= max;
        const canBuy =
          !maxed &&
          (!u.purchasableWhen || evaluateCondition(u.purchasableWhen, state, defs)) &&
          u.cost.every((c) => (state.resources[c.resourceId] ?? ZERO).gte(toDecimal(c.amount)));

        return (
          <li key={u.id} className={styles.item}>
            <div className={styles.head}>
              <span className={styles.name}>{t(u.name)}</span>
              {maxed ? (
                <span className={styles.owned}>{t('ui:purchased')}</span>
              ) : count > 0 ? (
                <span className={styles.owned}>
                  {t('ui:level')} {count}
                  {Number.isFinite(max) ? `/${max}` : ''}
                </span>
              ) : null}
            </div>
            {u.description ? <p className={styles.desc}>{t(u.description)}</p> : null}
            <div className={styles.meta}>
              <span className={styles.cost}>
                {t('ui:cost')}{' '}
                {u.cost
                  .map(
                    (c) =>
                      `${formatBigNumber(toDecimal(c.amount), i18n.resolvedLanguage)} ${t(
                        defs.resources.find((r) => r.id === c.resourceId)?.name ?? c.resourceId,
                      )}`,
                  )
                  .join(', ')}
              </span>
              <button
                type="button"
                className={styles.buy}
                disabled={!canBuy}
                onClick={() => buy(u.id)}
              >
                {t('ui:buy')}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
