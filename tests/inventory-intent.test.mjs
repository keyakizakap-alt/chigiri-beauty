import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldSuggestInventory } from '../server/inventory-intent.mjs';

test('absence and declining registration never offer the inventory handoff', () => {
  for (const input of ['手持ちはありません', '手持ちがないのでおすすめして', '手持ちはまだ登録していません', '手持ちの登録は不要です', '何も持っていません', '手持ちは分からない']) {
    assert.equal(shouldSuggestInventory(input, [], true), false, input);
  }
});
test('later proposal requests retain the latest inventory decision', () => {
  const history = [{role:'user', text:'手持ちはありません'}, {role:'assistant', text:'どんな仕上がりが好みですか？'}];
  assert.equal(shouldSuggestInventory('商品を提案して', history, true), false);
  assert.equal(shouldSuggestInventory('手持ちがあるので確認したい', history), true);
});
test('positive inventory and proposal requests can offer a user-controlled handoff', () => {
  for (const input of ['手持ち中心に考えたい', '手持ちを確認したい', '手持ちも含めて相談する']) assert.equal(shouldSuggestInventory(input), true);
  assert.equal(shouldSuggestInventory('商品候補を見たい', [], true), true);
  assert.equal(shouldSuggestInventory('乾燥が気になります'), false);
});
