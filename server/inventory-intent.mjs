/** The latest inventory statement wins; declining the picker is not consent. */
export function shouldSuggestInventory(input, history = [], proposalRequested = false) {
  const statements = [...history.filter(entry => entry.role === 'user').map(entry => entry.text), input];
  const latest = statements.reverse().find(text => /手持ち|持って|持つ|持た|マイアイテム/.test(text)) ?? '';
  const declined = /(?:手持ち|マイアイテム).{0,20}(?:ない|無い|ありません|いません|未登録|不要|スキップ|わからない|分からない)|持って(?:は)?(?:いない|ない|いません)|持たず/.test(latest);
  if (declined) return false;
  const explicit = /(?:手持ち|マイアイテム).{0,20}(?:確認|登録|選択|選ぶ|使|活か|含め|相談|中心|だけ|ある|あります)|持ってい(?:る|ます)/.test(input);
  return proposalRequested || explicit;
}
