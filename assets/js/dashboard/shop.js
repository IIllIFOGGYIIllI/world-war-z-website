// Self-contained message rendering: Shop must work without the Appeals controller.
const showShopInlineMessage = (element, message, state = 'error') => {
  if (!element) return;
  element.textContent = String(message || '');
  element.dataset.state = state;
  element.hidden = !message;
};

const shopCatalogue = document.querySelector('[data-shop-catalogue]');
const shopSearch = document.querySelector('[data-shop-search]');
const shopCategory = document.querySelector('[data-shop-category]');
const shopEmpty = document.querySelector('[data-shop-empty]');
const shopError = document.querySelector('[data-shop-error]');
const refreshShopButton = document.querySelector('[data-refresh-shop]');
const refreshShopOrdersButton = document.querySelector('[data-refresh-shop-orders]');
const shopOrderGuest = document.querySelector('[data-shop-order-guest]');
const shopOrderUnlinked = document.querySelector('[data-shop-order-unlinked]');
const shopOrderContent = document.querySelector('[data-shop-order-content]');
const shopOrderList = document.querySelector('[data-shop-order-list]');
const shopOrderEmpty = document.querySelector('[data-shop-order-empty]');
const shopPurchaseDialog = document.querySelector('[data-shop-purchase-dialog]');
const shopPurchaseForm = document.querySelector('[data-shop-purchase-form]');
const shopPurchaseQuantity = document.querySelector('[data-shop-purchase-quantity]');
const shopPurchaseQuantityField = document.querySelector('[data-shop-quantity-field]');
const shopPaymentMethod = document.querySelector('[data-shop-payment-method]');
const shopPaymentHelp = document.querySelector('[data-shop-payment-help]');
const shopPurchaseNote = document.querySelector('[data-shop-purchase-note]');
const shopPurchaseMessage = document.querySelector('[data-shop-purchase-message]');
const shopEventDeliveryFields = document.querySelector('[data-shop-event-delivery]');
const shopDeliveryLocation = document.querySelector('[data-shop-delivery-location]');
const shopCoordinateInputs = document.querySelector('[data-shop-coordinate-inputs]');
const shopDeliveryX = document.querySelector('[data-shop-delivery-x]');
const shopDeliveryY = document.querySelector('[data-shop-delivery-y]');
const shopDeliveryZ = document.querySelector('[data-shop-delivery-z]');
const shopDeliveryRotation = document.querySelector('[data-shop-delivery-rotation]');
const shopSaveLocation = document.querySelector('[data-shop-save-location]');
const shopSaveLocationName = document.querySelector('[data-shop-save-location-name]');
const shopSaveNameField = document.querySelector('[data-shop-save-name-field]');
const shopCoordinateConfirm = document.querySelector('[data-shop-coordinate-confirm]');
const shopPurchaseCancelButtons = [...document.querySelectorAll('[data-shop-purchase-cancel]')];
const confirmShopPurchaseButton = document.querySelector('[data-confirm-shop-purchase]');
const shopCartList = document.querySelector('[data-shop-cart-list]');
const shopCartEmpty = document.querySelector('[data-shop-cart-empty]');
const shopCartSummary = document.querySelector('[data-shop-cart-summary]');
const shopCartClearButton = document.querySelector('[data-shop-cart-clear]');
const shopCartCheckoutButton = document.querySelector('[data-shop-cart-checkout]');
const adminShopOrderScope = document.querySelector('[data-admin-shop-order-scope]');
const adminShopOrderList = document.querySelector('[data-admin-shop-order-list]');
const adminShopOrderEmpty = document.querySelector('[data-admin-shop-order-empty]');
const adminShopOrderError = document.querySelector('[data-admin-shop-order-error]');
const refreshAdminShopOrdersButton = document.querySelector('[data-refresh-admin-shop-orders]');
const shopOrderNavBadge = document.querySelector('[data-shop-order-nav-badge]');
const shopOrderActionDialog = document.querySelector('[data-shop-order-action-dialog]');
const shopOrderActionForm = document.querySelector('[data-shop-order-action-form]');
const shopOrderActionNote = document.querySelector('[data-shop-order-action-note]');
const shopOrderActionNoteField = shopOrderActionNote?.closest('.dialog-field');
const shopOrderActionNoteLabel = document.querySelector('[data-shop-order-action-note-label]');
const shopOrderActionNoteHelp = document.querySelector('[data-shop-order-action-note-help]');
const shopOrderActionMessage = document.querySelector('[data-shop-order-action-message]');
const shopOrderActionCancelButtons = [...document.querySelectorAll('[data-shop-order-action-cancel]')];
const confirmShopOrderActionButton = document.querySelector('[data-confirm-shop-order-action]');
const ownerShopEnabled = document.querySelector('[data-owner-shop-enabled]');
const ownerShopWebsiteEnabled = document.querySelector('[data-owner-shop-website-enabled]');
const ownerShopRequiredRole = document.querySelector('[data-owner-shop-required-role]');
const ownerShopImageUrl = document.querySelector('[data-owner-shop-image-url]');
const ownerShopRestartMin = document.querySelector('[data-owner-shop-restart-min]');
const ownerShopRestartMax = document.querySelector('[data-owner-shop-restart-max]');
const ownerShopDiscountList = document.querySelector('[data-shop-discount-list]');
const ownerShopDiscountEmpty = document.querySelector('[data-shop-discount-empty]');
const addShopDiscountButton = document.querySelector('[data-add-shop-discount]');
const ownerShopTitle = document.querySelector('[data-owner-shop-title]');
const ownerShopDescription = document.querySelector('[data-owner-shop-description]');
const ownerShopInstructions = document.querySelector('[data-owner-shop-instructions]');
const ownerShopMessage = document.querySelector('[data-owner-shop-message]');
const ownerShopItemList = document.querySelector('[data-owner-shop-item-list]');
const ownerShopEmpty = document.querySelector('[data-owner-shop-empty]');
const ownerShopError = document.querySelector('[data-owner-shop-error]');
const refreshShopConfigButton = document.querySelector('[data-refresh-shop-config]');
const syncDayzCatalogueButton = document.querySelector('[data-sync-dayz-catalogue]');
const ownerShopSyncMessage = document.querySelector('[data-owner-shop-sync-message]');
const ownerShopExclusionCount = document.querySelector('[data-owner-shop-exclusion-count]');
const ownerShopExclusionPattern = document.querySelector('[data-owner-shop-exclusion-pattern]');
const ownerShopExclusionReason = document.querySelector('[data-owner-shop-exclusion-reason]');
const ownerShopAddExclusion = document.querySelector('[data-owner-shop-add-exclusion]');
const ownerShopExclusionMessage = document.querySelector('[data-owner-shop-exclusion-message]');
const ownerShopExclusionList = document.querySelector('[data-owner-shop-exclusion-list]');
const ownerShopExclusionEmpty = document.querySelector('[data-owner-shop-exclusion-empty]');
const refreshShopSettingsButton = document.querySelector('[data-refresh-shop-settings]');
const saveShopSettingsButton = document.querySelector('[data-save-shop-settings]');
const newShopItemButton = document.querySelector('[data-new-shop-item]');
const shopItemDialog = document.querySelector('[data-shop-item-dialog]');
const shopItemForm = document.querySelector('[data-shop-item-form]');
const shopItemCancelButtons = [...document.querySelectorAll('[data-shop-item-cancel]')];
const shopItemMessage = document.querySelector('[data-shop-item-message]');
const shopItemDeliveryType = document.querySelector('[data-shop-item-delivery-type]');
const shopItemTypes = document.querySelector('[data-shop-item-types]');
const shopItemRequiredRoles = document.querySelector('[data-shop-item-required-roles]');
const shopItemRequireAllRoles = document.querySelector('[data-shop-item-require-all-roles]');
const shopItemCooldownEnabled = document.querySelector('[data-shop-item-cooldown-enabled]');
const shopItemLimitGlobal = document.querySelector('[data-shop-item-limit-global]');
const shopItemLimitCount = document.querySelector('[data-shop-item-limit-count]');
const shopItemLimitSeconds = document.querySelector('[data-shop-item-limit-seconds]');
const shopPurchaseWindow = document.querySelector('[data-shop-purchase-window]');
const shopItemHidden = document.querySelector('[data-shop-item-hidden]');
const shopLabelOverrideField = document.querySelector('[data-shop-label-override-field]');
const shopItemLabelOverride = document.querySelector('[data-shop-item-label-override]');
const shopItemScopeInputs = [...document.querySelectorAll('[data-shop-item-scope]')];
const shopItemDiscountList = document.querySelector('[data-shop-item-discount-list]');
const shopItemDiscountEmpty = document.querySelector('[data-shop-item-discount-empty]');
const shopItemDiscountCount = document.querySelector('[data-shop-item-discount-count]');
const addShopItemDiscountButton = document.querySelector('[data-add-shop-item-discount]');
const shopManualOnlyFields = [...document.querySelectorAll('[data-shop-manual-only]')];
const shopEventProfileEditors = [...document.querySelectorAll('[data-shop-event-profile]')];
const shopEventXml = document.querySelector('[data-shop-event-xml]');
const shopEventZone = document.querySelector('[data-shop-event-zone]');
const shopEventXmlStatus = document.querySelector('[data-event-xml-status]');
const shopEventZoneStatus = document.querySelector('[data-event-zone-status]');
const shopEventXmlCount = document.querySelector('[data-event-xml-count]');
const shopEventZoneCount = document.querySelector('[data-event-zone-count]');
const shopEventChildReadout = document.querySelector('[data-shop-event-child-readout]');
const shopEventXmlTools = [...document.querySelectorAll('[data-event-xml-action]')];
const shopEventZoneTools = [...document.querySelectorAll('[data-event-zone-action]')];
const shopPriceQuickButtons = [...document.querySelectorAll('[data-shop-price-value]')];
const shopCategoryQuickButtons = [...document.querySelectorAll('[data-shop-category-value]')];
const ownerEventItemList = document.querySelector('[data-owner-event-item-list]');
const ownerEventItemEmpty = document.querySelector('[data-owner-event-item-empty]');
const newEventItemButton = document.querySelector('[data-new-event-item]');
const shopModeButtons = [...document.querySelectorAll('[data-shop-mode]')];
const shopManualCount = document.querySelector('[data-shop-manual-count]');
const shopEventCount = document.querySelector('[data-shop-event-count]');
const shopQuantityLabel = document.querySelector('[data-shop-quantity-label]');
const shopQuantityHelp = document.querySelector('[data-shop-quantity-help]');
const shopCoordinateMap = document.querySelector('[data-shop-coordinate-map]');
const shopMapFullscreen = document.querySelector('[data-shop-map-fullscreen]');
const shopMapSelected = document.querySelector('[data-shop-map-selected]');
const ownerShopSearch = document.querySelector('[data-owner-shop-search]');
const ownerShopCategory = document.querySelector('[data-owner-shop-category]');
const ownerShopStatus = document.querySelector('[data-owner-shop-status]');
const ownerShopSource = document.querySelector('[data-owner-shop-source]');
const ownerShopBulkCount = document.querySelector('[data-owner-shop-bulk-count]');
const ownerShopFilteredCount = document.querySelector('[data-owner-shop-filtered-count]');
const ownerShopSelectPageButton = document.querySelector('[data-owner-shop-select-page]');
const ownerShopSelectFilteredButton = document.querySelector('[data-owner-shop-select-filtered]');
const ownerShopClearSelectionButton = document.querySelector('[data-owner-shop-clear-selection]');
const ownerShopBulkAction = document.querySelector('[data-owner-shop-bulk-action]');
const ownerShopBulkValueField = document.querySelector('[data-owner-shop-bulk-value-field]');
const ownerShopBulkValueLabel = document.querySelector('[data-owner-shop-bulk-value-label]');
const ownerShopBulkValue = document.querySelector('[data-owner-shop-bulk-value]');
const ownerShopBulkSecondaryField = document.querySelector('[data-owner-shop-bulk-secondary-field]');
const ownerShopBulkSecondary = document.querySelector('[data-owner-shop-bulk-secondary]');
const ownerShopBulkPeriodUnit = document.querySelector('[data-owner-shop-bulk-period-unit]');
const ownerShopBulkSharedField = document.querySelector('[data-owner-shop-bulk-shared-field]');
const ownerShopBulkShared = document.querySelector('[data-owner-shop-bulk-shared]');
const ownerShopBulkPreviewTitle = document.querySelector('[data-owner-shop-bulk-preview-title]');
const ownerShopBulkPreviewCopy = document.querySelector('[data-owner-shop-bulk-preview-copy]');
const ownerShopApplyBulkButton = document.querySelector('[data-owner-shop-apply-bulk]');
const ownerShopBulkMessage = document.querySelector('[data-owner-shop-bulk-message]');
const ownerEventSearch = document.querySelector('[data-owner-event-search]');
const ownerEventCategory = document.querySelector('[data-owner-event-category]');
const ownerShopPageSummary = document.querySelector('[data-owner-shop-page-summary]');
const ownerShopPagination = document.querySelector('[data-owner-shop-pagination]');
const ownerEventPageSummary = document.querySelector('[data-owner-event-page-summary]');
const ownerEventPagination = document.querySelector('[data-owner-event-pagination]');

let shopItems = [];
let memberShopOrders = [];
let selectedShopItem = null;
let shopCart = [];
let shopCartCheckout = false;
let shopCashBalance = 0;
let shopBankBalance = 0;
let selectedShopOrder = null;
let selectedShopOrderAction = '';
let ownerShopItems = [];
let ownerShopRoles = [];
let ownerShopDiscounts = [];
let ownerShopSyncExclusions = [];
let editingShopItemDiscounts = [];
let editingShopItemId = null;
let shopPurchasesEnabled = false;
let shopRequestInProgress = false;
let shopRequestEpoch = 0;
let shopRefreshPending = false;
let shopPurchaseInProgress = false;
let adminShopRequestInProgress = false;
let adminShopRequestEpoch = 0;
let shopOrderActionInProgress = false;
let ownerShopRequestInProgress = false;
let savedDeliveryLocations = [];
let shopCatalogueMode = 'manual';
let shopCoordinateMapInstance = null;
let ownerShopPage = 1;
let ownerShopSelectedIds = new Set();
let ownerShopBulkInProgress = false;
let ownerEventPage = 1;
let shopRestartOperations = null;
const OWNER_SHOP_PAGE_SIZE = 50;

const DEFAULT_EVENT_XML = `<event name="Vehicle">
    <nominal>1</nominal>
    <min>1</min>
    <max>1</max>
    <lifetime>3888000</lifetime>
    <restock>0</restock>
    <saferadius>1</saferadius>
    <distanceradius>1</distanceradius>
    <cleanupradius>100</cleanupradius>
    <flags deletable="0" init_random="0" remove_damaged="1" />
    <position>fixed</position>
    <limit>child</limit>
    <active>1</active>
    <children>
        <child lootmax="0" lootmin="0" max="1" min="1" type="VehiclePLACEHOLDER" />
    </children>
</event>`;

const resetShopPanels = () => {
  shopOrderGuest?.removeAttribute('hidden');
  shopOrderUnlinked?.setAttribute('hidden', '');
  shopOrderContent?.setAttribute('hidden', '');
  memberShopOrders = [];
  if (shopOrderList) shopOrderList.replaceChildren();
  setText('[data-shop-wallet]', 'Sign in required');
  setText('[data-shop-bank]', 'Sign in required');
  shopCashBalance = 0; shopBankBalance = 0;
  setText('[data-shop-open-orders]', '—');
};

const dashboardShopCartKey = () => `wwz_dashboard_shop_cart_v1:${window.WWZServerContext?.getSelectedServer?.()?.key || 'unselected'}`;
const dashboardNormalOrderMax = (item) => Math.max(0, Math.min(
  50,
  Math.max(0, Number(item?.max_per_order ?? 50) || 0),
  item?.stock_quantity == null ? 50 : Math.max(0, Number(item.stock_quantity) || 0),
  item?.remaining_member_limit == null ? 50 : Math.max(0, Number(item.remaining_member_limit) || 0)
));
const saveDashboardShopCart = () => { try { localStorage.setItem(dashboardShopCartKey(), JSON.stringify(shopCart)); } catch {} };
const loadDashboardShopCart = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(dashboardShopCartKey()) || '[]');
    shopCart = Array.isArray(parsed) ? parsed.map((line) => ({ item_id: Number(line.item_id), quantity: Math.max(1, Math.trunc(Number(line.quantity) || 1)) })).filter((line) => Number.isFinite(line.item_id)) : [];
  } catch { shopCart = []; }
};
const dashboardCartEntries = () => {
  const byId = new Map(shopItems.map((item) => [Number(item.item_id), item]));
  return shopCart.map((line) => ({ line, item: byId.get(Number(line.item_id)) })).filter((entry) => entry.item && entry.item.delivery_type !== 'event');
};
const normalizeDashboardShopCart = () => {
  const byId = new Map(shopItems.map((item) => [Number(item.item_id), item]));
  const seen = new Set();
  shopCart = shopCart.filter((line) => {
    const item = byId.get(Number(line.item_id));
    if (!item || item.delivery_type === 'event' || !item.available || seen.has(Number(line.item_id))) return false;
    const max = dashboardNormalOrderMax(item);
    if (max < 1) return false;
    seen.add(Number(line.item_id));
    line.quantity = Math.min(max, Math.max(1, Math.trunc(Number(line.quantity) || 1)));
    return true;
  }).slice(0, 25);
  saveDashboardShopCart();
};
const dashboardCartSubtotal = () => dashboardCartEntries().reduce((sum, { line, item }) => sum + Number(line.quantity || 1) * Number(item.price || 0), 0);
const dashboardCartUnitCount = () => shopCart.reduce((sum, line) => sum + Math.max(1, Number(line.quantity) || 1), 0);
const renderDashboardShopCart = () => {
  if (!shopCartList) return;
  const entries = dashboardCartEntries();
  const units = dashboardCartUnitCount();
  setText('[data-shop-cart-count]', `${units.toLocaleString()} item${units === 1 ? '' : 's'}`);
  setText('[data-shop-cart-lines]', String(entries.length));
  setText('[data-shop-cart-units]', units.toLocaleString());
  setText('[data-shop-cart-subtotal]', formatMoney(dashboardCartSubtotal()));
  shopCartList.replaceChildren();
  entries.forEach(({ line, item }) => {
    const row = document.createElement('div'); row.className = 'dashboard-shop-cart-line';
    const copy = document.createElement('div'); const name = document.createElement('strong'); name.textContent = item.name; const meta = document.createElement('small'); meta.textContent = `${item.sku} · ${formatMoney(item.price)} each · max ${dashboardNormalOrderMax(item)}`; copy.append(name, meta);
    const controls = document.createElement('div');
    const quantity = document.createElement('input'); quantity.type = 'number'; quantity.min = '1'; quantity.max = String(dashboardNormalOrderMax(item)); quantity.step = '1'; quantity.value = String(line.quantity); quantity.setAttribute('aria-label', `${item.name} quantity`);
    quantity.addEventListener('change', () => { line.quantity = Math.min(dashboardNormalOrderMax(item), Math.max(1, Math.trunc(Number(quantity.value) || 1))); saveDashboardShopCart(); renderDashboardShopCart(); renderShopCatalogue(); });
    const total = document.createElement('strong'); total.textContent = formatMoney(Number(item.price || 0) * Number(line.quantity || 1));
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'secondary-action compact-action'; remove.textContent = 'Remove'; remove.addEventListener('click', () => { shopCart = shopCart.filter((entry) => Number(entry.item_id) !== Number(item.item_id)); saveDashboardShopCart(); renderDashboardShopCart(); renderShopCatalogue(); });
    controls.append(quantity, total, remove); row.append(copy, controls); shopCartList.append(row);
  });
  const hasItems = entries.length > 0;
  shopCartList.hidden = !hasItems; if (shopCartEmpty) shopCartEmpty.hidden = hasItems; if (shopCartSummary) shopCartSummary.hidden = !hasItems;
  if (shopCartClearButton) shopCartClearButton.disabled = !hasItems;
  if (shopCartCheckoutButton) shopCartCheckoutButton.disabled = !hasItems;
};
const addDashboardShopCart = (item) => {
  if (!authenticatedUser) { handleAuthAction(); return; }
  if (!shopPurchasesEnabled || !item?.available || item.delivery_type === 'event') return;
  const max = dashboardNormalOrderMax(item); if (max < 1) return;
  const existing = shopCart.find((line) => Number(line.item_id) === Number(item.item_id));
  if (existing) existing.quantity = Math.min(max, Number(existing.quantity || 0) + 1);
  else { if (shopCart.length >= 25) { document.querySelector('#dashboard-shop-cart')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; } shopCart.push({ item_id: Number(item.item_id), quantity: 1 }); }
  saveDashboardShopCart(); renderDashboardShopCart(); renderShopCatalogue();
};
const clearDashboardShopCart = () => { shopCart = []; saveDashboardShopCart(); renderDashboardShopCart(); renderShopCatalogue(); };
const updateDashboardPaymentHelp = () => {
  if (!shopPaymentHelp) return;
  shopPaymentHelp.textContent = shopPaymentMethod?.value === 'bank' ? `Protected Bank available: ${formatMoney(shopBankBalance)}` : `Cash / Wallet available: ${formatMoney(shopCashBalance)}`;
};

const populateShopCategories = () => {
  if (!shopCategory) return;
  const selected = shopCategory.value || 'all';
  shopCategory.replaceChildren();
  const all = document.createElement('option');
  all.value = 'all';
  all.textContent = 'All categories';
  shopCategory.append(all);
  [...new Set(shopItems.filter((item) => (item.delivery_type === 'event' ? 'event' : 'manual') === shopCatalogueMode).map((item) => String(item.category)))].sort((a, b) => a.localeCompare(b)).forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    shopCategory.append(option);
  });
  shopCategory.value = [...shopCategory.options].some((option) => option.value === selected) ? selected : 'all';
};

const populatePurchaseLocationSelect = () => {
  if (!shopDeliveryLocation) return;
  const selected = shopDeliveryLocation.value || '';
  shopDeliveryLocation.replaceChildren();
  const manual = document.createElement('option');
  manual.value = '';
  manual.textContent = 'Enter new coordinates';
  shopDeliveryLocation.append(manual);
  savedDeliveryLocations.forEach((location) => {
    const option = document.createElement('option');
    option.value = String(location.location_id);
    option.textContent = `${location.name}${location.is_default ? ' · Default' : ''} — X ${location.x}, Y ${location.y}, Z ${location.z}, A ${location.rotation}°`;
    shopDeliveryLocation.append(option);
  });
  if ([...shopDeliveryLocation.options].some((option) => option.value === selected)) {
    shopDeliveryLocation.value = selected;
  } else {
    const defaultLocation = savedDeliveryLocations.find((location) => location.is_default);
    shopDeliveryLocation.value = defaultLocation ? String(defaultLocation.location_id) : '';
  }
};

const ensureShopCoordinateMap = () => {
  if (shopCoordinateMapInstance || !shopCoordinateMap || !window.WWZMap) return shopCoordinateMapInstance;
  const mapKey = window.WWZServerContext?.getMapKey?.();
  const worldSize = Number(window.WWZServerContext?.getWorldSize?.());
  if (!mapKey || !worldSize) return null;
  [shopDeliveryX, shopDeliveryZ].forEach((input) => { if (input) input.max = String(worldSize); });
  shopCoordinateMapInstance = window.WWZMap.create(shopCoordinateMap, {
    mapKey,
    mode: 'picker',
    selectable: true,
    copyOnSelect: false,
    roadsVisible: true,
    trailsVisible: false,
    selectedElement: shopMapSelected,
    zoomInButton: document.querySelector('[data-shop-map-zoom-in]'),
    zoomOutButton: document.querySelector('[data-shop-map-zoom-out]'),
    resetButton: document.querySelector('[data-shop-map-reset]'),
    fullscreenButton: shopMapFullscreen,
    fullscreenTarget: shopCoordinateMap,
    emptySelectionText: 'No coordinates selected',
    onSelect: ({ x, z }) => {
      if (shopDeliveryLocation?.value) return;
      if (shopDeliveryX) shopDeliveryX.value = x.toFixed(1);
      if (shopDeliveryZ) shopDeliveryZ.value = z.toFixed(1);
      if (shopDeliveryY && shopDeliveryY.value === '') shopDeliveryY.value = '0';
      updateCoordinateMarker();
    }
  });
  return shopCoordinateMapInstance;
};

const resetCoordinatePicker = () => {
  const instance = ensureShopCoordinateMap();
  instance?.reset();
};

const updateCoordinateMarker = () => {
  const rawX = String(shopDeliveryX?.value ?? '').trim();
  const rawZ = String(shopDeliveryZ?.value ?? '').trim();
  const x = Number(rawX);
  const z = Number(rawZ);
  const worldSize = Number(window.WWZServerContext?.getWorldSize?.());
  const valid = rawX !== '' && rawZ !== '' && Number.isFinite(x) && Number.isFinite(z) && x >= 0 && x <= worldSize && z >= 0 && z <= worldSize;
  if (shopMapSelected && !shopCoordinateMapInstance) {
    shopMapSelected.textContent = valid ? `X ${x.toFixed(1)} · Z ${z.toFixed(1)}` : 'No coordinates selected';
  }
  if (!shopCoordinateMapInstance) return;
  if (valid) shopCoordinateMapInstance.setSelection(x, z, { notify: false });
  else shopCoordinateMapInstance.clearSelection({ notify: false });
  shopCoordinateMapInstance.setSelectionEnabled(!shopDeliveryLocation?.value);
};

const syncShopDeliveryForm = () => {
  const isEvent = shopCartCheckout || selectedShopItem?.delivery_type === 'event' || selectedShopItem?.requires_coordinates;
  if (shopEventDeliveryFields) shopEventDeliveryFields.hidden = !isEvent;
  if (!isEvent) return;
  const usesSavedLocation = Boolean(shopDeliveryLocation?.value);
  if (shopCoordinateInputs) shopCoordinateInputs.hidden = usesSavedLocation;
  [shopDeliveryX, shopDeliveryY, shopDeliveryZ, shopDeliveryRotation].forEach((input) => {
    if (!input) return;
    // A selected saved location is represented by location_id only. Disable the
    // hidden manual inputs so legacy multi-decimal coordinates cannot trigger
    // browser step-mismatch validation and silently block the submit event.
    input.disabled = usesSavedLocation;
    input.required = !usesSavedLocation && !shopCartCheckout;
  });
  if (shopSaveLocation) {
    shopSaveLocation.disabled = usesSavedLocation || shopCartCheckout;
    if (usesSavedLocation) shopSaveLocation.checked = false;
  }
  if (shopSaveNameField) shopSaveNameField.hidden = usesSavedLocation || shopCartCheckout || !shopSaveLocation?.checked;
  if (shopSaveLocationName) shopSaveLocationName.required = !usesSavedLocation && Boolean(shopSaveLocation?.checked);
  if (shopCoordinateConfirm) shopCoordinateConfirm.required = true;
  shopCoordinateMap?.classList.toggle('saved-location-active', usesSavedLocation);
  if (usesSavedLocation) {
    const location = savedDeliveryLocations.find((entry) => String(entry.location_id) === String(shopDeliveryLocation?.value));
    if (location) {
      if (shopDeliveryX) shopDeliveryX.value = String(location.x);
      if (shopDeliveryY) shopDeliveryY.value = String(location.y);
      if (shopDeliveryZ) shopDeliveryZ.value = String(location.z);
      if (shopDeliveryRotation) shopDeliveryRotation.value = String(location.rotation);
    }
  }
  updateCoordinateMarker();
};

const openShopPurchase = (item) => {
  if (!authenticatedUser) {
    handleAuthAction();
    return;
  }
  if (!shopPurchasesEnabled || !item?.available || shopPurchaseInProgress) return;
  shopCartCheckout = false;
  dashboardCartDeliveryPlan = null;
  const routesHost = document.querySelector('[data-shop-cart-routes]'); if (routesHost) routesHost.hidden = true;
  selectedShopItem = item;
  shopPurchaseForm?.reset();
  if (shopPurchaseQuantityField) shopPurchaseQuantityField.hidden = false;
  if (shopPaymentMethod) shopPaymentMethod.value = 'cash';
  const isEvent = item.delivery_type === 'event';
  if (shopPurchaseQuantity) {
    const minimumRestarts = Math.max(1, Number(item.delivery?.minimum_restarts || 1));
    const maximumRestarts = Math.min(30000, Math.max(minimumRestarts, Number(item.delivery?.maximum_restarts || 30000)));
    shopPurchaseQuantity.value = String(isEvent ? minimumRestarts : 1);
    shopPurchaseQuantity.min = String(isEvent ? minimumRestarts : 1);
    shopPurchaseQuantity.max = String(isEvent ? maximumRestarts : Math.max(1, Math.min(
      50, dashboardNormalOrderMax(item)
    )));
    shopPurchaseQuantity.disabled = false;
    if (shopQuantityLabel) shopQuantityLabel.textContent = isEvent ? 'Number Of Restarts' : 'Quantity';
    if (shopQuantityHelp) shopQuantityHelp.textContent = isEvent ? `Price is per restart · allowed ${minimumRestarts.toLocaleString()}–${maximumRestarts.toLocaleString()}.` : 'Number of items to purchase.';
  }
  if (shopDeliveryY) shopDeliveryY.value = '0';
  if (shopDeliveryRotation) shopDeliveryRotation.value = '0';
  populatePurchaseLocationSelect();
  if (isEvent && !savedDeliveryLocations.length) loadDeliveryLocations(undefined, { quiet: true }).then(() => { populatePurchaseLocationSelect(); syncShopDeliveryForm(); });
  syncShopDeliveryForm();
  setText('[data-shop-purchase-title]', `Buy ${item.name}?`);
  setText('[data-shop-purchase-item]', `${item.name} · ${item.sku}`);
  const deliveryText = isEvent ? 'Restart-Bound Event Spawn' : 'Automatic coordinate delivery';
  setText('[data-shop-purchase-price]', `${formatMoney(item.price)} ${isEvent ? 'per restart' : 'each'} · ${shopStockText(item)} · ${deliveryText}`);
  showShopInlineMessage(shopPurchaseMessage, '');
  updateDashboardPaymentHelp();
  updateShopPurchaseTotal();
  if (typeof shopPurchaseDialog?.showModal === 'function') shopPurchaseDialog.showModal();
  else shopPurchaseDialog?.setAttribute('open', '');
  if (isEvent) {
    window.setTimeout(() => {
      const instance = ensureShopCoordinateMap();
      resetCoordinatePicker();
      updateCoordinateMarker();
      instance?.invalidateSize();
    }, 0);
  }
};

const updateShopPurchaseTotal = () => {
  const total = shopCartCheckout ? dashboardCartSubtotal() : Math.max(1, Number(shopPurchaseQuantity?.value || 1)) * Number(selectedShopItem?.price || 0);
  const source = shopPaymentMethod?.value === 'bank' ? 'Protected Bank' : 'Cash / Wallet';
  setText('[data-shop-purchase-total]', `${source} will be debited ${formatMoney(total)} immediately.`);
};
let dashboardCartDeliveryPlan = null;
const openDashboardCartCheckout = () => {
  normalizeDashboardShopCart(); const entries = dashboardCartEntries();
  if (!authenticatedUser) { handleAuthAction(); return; }
  if (!entries.length || !shopPurchasesEnabled || shopPurchaseInProgress) return;
  shopCartCheckout = true; selectedShopItem = null; shopPurchaseForm?.reset();
  if (shopPurchaseQuantityField) shopPurchaseQuantityField.hidden = true; if (shopPaymentMethod) shopPaymentMethod.value = 'cash';
  if (shopDeliveryY) shopDeliveryY.value = '0'; if (shopDeliveryRotation) shopDeliveryRotation.value = '0';
  populatePurchaseLocationSelect();
  const routesHost = document.querySelector('[data-shop-cart-routes]');
  if (routesHost) routesHost.hidden = false;
  dashboardCartDeliveryPlan = window.WWZCartDeliveries.create({
    host: routesHost, entries, locations: savedDeliveryLocations,
    worldSize: Number(window.WWZServerContext?.getWorldSize?.()) || 15360
  });
  loadDeliveryLocations(undefined, { quiet: true }).then(() => {
    populatePurchaseLocationSelect(); syncShopDeliveryForm();
    dashboardCartDeliveryPlan?.refreshLocations(savedDeliveryLocations);
  }); syncShopDeliveryForm();
  const units = dashboardCartUnitCount(); setText('[data-shop-purchase-title]', 'Checkout Shopping Cart'); setText('[data-shop-purchase-item]', `${entries.length} different items · ${units.toLocaleString()} total units`); setText('[data-shop-purchase-price]', 'One payment · per-product delivery locations');
  showShopInlineMessage(shopPurchaseMessage, ''); updateDashboardPaymentHelp(); updateShopPurchaseTotal();
  if (typeof shopPurchaseDialog?.showModal === 'function') shopPurchaseDialog.showModal(); else shopPurchaseDialog?.setAttribute('open', '');
  window.setTimeout(() => { const instance = ensureShopCoordinateMap(); resetCoordinatePicker(); updateCoordinateMarker(); instance?.invalidateSize(); }, 0);
};
shopPurchaseQuantity?.addEventListener('input', updateShopPurchaseTotal);
shopPaymentMethod?.addEventListener('change', () => { updateDashboardPaymentHelp(); updateShopPurchaseTotal(); });
shopCartClearButton?.addEventListener('click', clearDashboardShopCart);
shopCartCheckoutButton?.addEventListener('click', openDashboardCartCheckout);
shopDeliveryLocation?.addEventListener('change', syncShopDeliveryForm);
shopSaveLocation?.addEventListener('change', syncShopDeliveryForm);
[shopDeliveryX, shopDeliveryZ].forEach((input) => input?.addEventListener('input', updateCoordinateMarker));


const shopPreviewFallback = (item) => {
  if (item?.delivery_type === 'event' || item?.fulfilment_type === 'event') return 'assets/shop-previews/vehicles.svg';
  const key = String(item?.category || 'default').trim().toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const supported = new Set(['weapons','ammunition','magazines','medical','food-drink','clothing','tools','base-building-storage','vehicle-parts','containers','explosives','vehicles']);
  return `assets/shop-previews/${supported.has(key) ? key : 'default'}.svg`;
};
const shopPreviewImage = (item, className = 'shop-item-preview-image') => {
  const fallback = shopPreviewFallback(item);
  if (window.WWZShopWikiPreviews?.createImage) {
    return window.WWZShopWikiPreviews.createImage(item, fallback, className);
  }
  const image = document.createElement('img');
  image.className = className;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.alt = `${item?.name || 'DayZ item'} preview`;
  image.src = String(item?.preview_image_url || '').startsWith('https://') ? item.preview_image_url : fallback;
  image.addEventListener('error', () => { if (image.src.endsWith(fallback)) return; image.src = fallback; }, { once: true });
  return image;
};

const renderShopCatalogue = () => {
  if (!shopCatalogue) return;
  const query = String(shopSearch?.value || '').trim().toLowerCase();
  const category = shopCategory?.value || 'all';
  const visible = shopItems.filter((item) => {
    const type = item.delivery_type === 'event' ? 'event' : 'manual';
    const matchesMode = type === shopCatalogueMode;
    const matchesCategory = category === 'all' || String(item.category) === category;
    const haystack = `${item.item_id} ${item.name} ${item.sku} ${item.category} ${item.description}`.toLowerCase();
    return matchesMode && matchesCategory && (!query || haystack.includes(query));
  }).sort((a, b) => shopCatalogueMode === 'event' ? compareWWZVehicleLineup(a, b)
    : String(a.name || '').localeCompare(String(b.name || ''), undefined, { sensitivity: 'base', numeric: true }));
  shopCatalogue.replaceChildren();
  visible.forEach((item) => {
    const card = document.createElement('article');
    card.className = `shop-item-card${item.available ? '' : ' unavailable'}`;
    const preview = document.createElement('div');
    preview.className = 'shop-item-preview';
    preview.append(shopPreviewImage(item));
    const heading = document.createElement('div');
    heading.className = 'shop-item-heading';
    const copy = document.createElement('div');
    const categoryText = document.createElement('p');
    categoryText.className = 'panel-kicker';
    categoryText.textContent = `${item.category} · ${item.sku}`;
    const title = document.createElement('h2');
    title.textContent = item.name;
    copy.append(categoryText, title);
    const price = document.createElement('strong');
    price.className = 'shop-item-price';
    price.textContent = item.delivery_type === 'event' ? `${formatMoney(item.price)}/restart` : formatMoney(item.price);
    heading.append(copy, price);
    const description = document.createElement('p');
    description.textContent = item.description;
    const meta = document.createElement('div');
    meta.className = 'shop-item-meta';
    [
      item.delivery_type === 'event' ? `Event Item · ${Number(item.delivery?.minimum_restarts || 1).toLocaleString()}–${Number(item.delivery?.maximum_restarts || 30000).toLocaleString()} restarts` : 'Automatic item delivery',
      shopStockText(item),
      `Max ${item.max_per_order}/order`,
      shopMemberLimitText(item)
    ].forEach((value) => {
      const span = document.createElement('span');
      span.textContent = value;
      meta.append(span);
    });
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'primary-action wide';
    const linked = !document.querySelector('[data-shop-order-content]')?.hidden;
    const canBuy = shopPurchasesEnabled && linked && item.available;
    button.textContent = !shopPurchasesEnabled ? 'Purchases paused' : !authenticatedUser ? 'Sign in to buy' : !linked ? 'Link PSN to buy' : item.available ? (item.delivery_type === 'event' ? 'Order event delivery' : 'Add to cart') : 'Unavailable';
    button.disabled = !shopPurchasesEnabled || Boolean(authenticatedUser && !canBuy);
    button.addEventListener('click', () => item.delivery_type === 'event' ? openShopPurchase(item) : addDashboardShopCart(item));
    card.append(preview, heading, description, meta, button);
    shopCatalogue.append(card);
  });
  if (shopEmpty) shopEmpty.hidden = visible.length !== 0;
};

const appendDashboardOrderProgress = (card, order) => {
  const progress=dashboardOrderProgress(order); if(!progress) return;
  const track=document.createElement('div'); track.className='shop-order-track';
  progress.stages.forEach((label,index)=>{ const step=document.createElement('div'); step.className=index<progress.current?'complete':index===progress.current?'active':''; const dot=document.createElement('i'); const span=document.createElement('span'); span.textContent=label; step.append(dot,span); track.append(step); });
  card.append(track);
};
const appendDashboardRestartBanner = (card, order) => {
  if (dashboardOrderDeliveryState(order)!=='restart_pending') return;
  const banner=document.createElement('div'); banner.className='shop-order-restart-banner'; const icon=document.createElement('span'); icon.textContent='↻'; const copy=document.createElement('div'); const small=document.createElement('small'); small.textContent='Waiting for next DayZ restart'; const strong=document.createElement('strong'); const em=document.createElement('em');
  if(shopRestartOperations?.next_scheduled_restart){ strong.textContent=`${dashboardShopDuration(shopRestartOperations.restart_countdown_seconds)} remaining`; em.textContent=`Next restart ${formatAccountDate(shopRestartOperations.next_scheduled_restart)} · ${'server schedule'}`; }
  else if(shopRestartOperations?.restart_schedule_configured){ strong.textContent='Restart sync pending'; em.textContent='Countdown anchors on the next observed DayZ restart.'; }
  else { strong.textContent='Automatic restart tracking'; em.textContent='Railway will continue monitoring the order.'; }
  copy.append(small,strong,em); banner.append(icon,copy); card.append(banner);
};
const appendDashboardRentalProgress = (card, order) => {
  if (order?.delivery_type !== 'event') return;
  const { purchased, remaining, used, percent } = window.WWZPlayerEvidence.rentalEvidence(order);
  const status = dashboardOrderDeliveryState(order);
  const block = document.createElement('div'); block.className = 'shop-rental-progress';
  const head = document.createElement('div');
  const strong = document.createElement('strong');
  strong.textContent = remaining === null ? 'Remaining credits unconfirmed' : `${remaining.toLocaleString()} restart${remaining === 1 ? '' : 's'} remaining`;
  const span = document.createElement('span');
  span.textContent = remaining === null ? (purchased === null ? 'Purchased term unavailable' : `${purchased.toLocaleString()} purchased · awaiting recorded balance`) : `${used.toLocaleString()} used · ${purchased.toLocaleString()} purchased`;
  head.append(strong, span);
  const meter = document.createElement('div');
  const fill = document.createElement('i');
  fill.style.width = `${percent ?? 0}%`;
  meter.hidden = percent === null;
  meter.append(fill);
  const note = document.createElement('small');
  note.className = 'rental-progress-note';
  note.textContent = status === 'active'
    ? 'Rental active · remaining restarts are tracked separately for this vehicle.'
    : status === 'restart_pending'
      ? 'Waiting for first spawn · rental restart tracking begins after activation.'
      : status === 'cleanup_due'
        ? 'Rental term complete · automatic file cleanup is queued.'
        : status === 'fulfilled'
          ? 'Rental complete · automatic file cleanup finished.'
          : 'Each vehicle has its own order, delivery location and restart term.';
  const link = document.createElement('a');
  link.className = 'secondary-action compact-action rental-manage-link';
  link.href = 'shop.html?section=rentals';
  link.textContent = 'Manage rentals';
  link.setAttribute('aria-label', `Manage rental order #${order.order_id} in the member shop`);
  block.append(head, meter, note, link);
  card.append(block);
};
// Recent shop history is bounded; keep independently persisted rentals visible.
const mergeShopOrderPortfolio = (recent, portfolio) => {
  const combined = new Map();
  [...(Array.isArray(recent) ? recent : []), ...(Array.isArray(portfolio?.rentals) ? portfolio.rentals : [])]
    .forEach((order) => {
      const id = Number(order?.order_id);
      if (Number.isSafeInteger(id) && id > 0) combined.set(id, order);
    });
  return [...combined.values()].sort((a, b) => Number(b.order_id) - Number(a.order_id));
};
const renderMemberShopOrders = (orders) => {
  if (!shopOrderList) return;
  shopOrderList.replaceChildren();
  const safeOrders = Array.isArray(orders) ? orders : [];
  setText('[data-shop-orders-open-summary]', String(safeOrders.filter((order)=>['pending','processing'].includes(String(order.status||'').toLowerCase())).length));
  setText('[data-shop-orders-waiting-summary]', String(safeOrders.filter((order)=>dashboardOrderDeliveryState(order)==='restart_pending').length));
  setText('[data-shop-orders-rental-summary]', String(safeOrders.filter((order)=>order.delivery_type==='event'&&dashboardOrderDeliveryState(order)==='active').length));
  setText('[data-shop-orders-complete-summary]', String(safeOrders.filter((order)=>String(order.status||'').toLowerCase()==='fulfilled').length));
  safeOrders.forEach((order) => {
    const isEvent=order.delivery_type==='event'; const card=document.createElement('article'); card.className=`shop-order-card tracked-order ${isEvent?'rental-order':'item-order'}`;
    const heading=document.createElement('div'); heading.className='shop-order-card-heading'; const copy=document.createElement('div'); const kicker=document.createElement('small'); kicker.className='shop-order-kicker'; kicker.textContent=`${isEvent?'Vehicle / event rental':'Automatic item delivery'} · Order #${order.order_id}`; const title=document.createElement('strong'); title.textContent=order.item?.name||'Shop order'; const sub=document.createElement('span'); sub.textContent=isEvent?`${Number(order.event_restarts||1).toLocaleString()} restart(s) purchased`:`${Number(order.quantity||1).toLocaleString()} × ${order.item?.name||'item'}`; copy.append(kicker,title,sub); const status=document.createElement('span'); status.className=`shop-order-status ${dashboardOrderClass(order)}`; status.textContent=dashboardOrderDisplayStatus(order); heading.append(copy,status); card.append(heading);
    const facts=document.createElement('div'); facts.className='shop-order-facts'; [[isEvent?'Rental term':'Quantity',isEvent?`${Number(order.event_restarts||1).toLocaleString()} restarts`:Number(order.quantity||1).toLocaleString()],['Total paid',formatMoney(order.total_price)],['Paid from',String(order.payment_method||'cash').toLowerCase()==='bank'?'Protected Bank':'Cash / Wallet'],['Ordered',formatAccountDate(order.created_at)],['Delivery',dashboardOrderDisplayStatus(order)]].forEach(([label,value])=>{ const block=document.createElement('div'); const small=document.createElement('span'); small.textContent=label; const strong=document.createElement('strong'); strong.textContent=value; block.append(small,strong); facts.append(block); }); card.append(facts);
    appendDashboardOrderProgress(card,order); appendDashboardRestartBanner(card,order); appendDashboardRentalProgress(card,order);
    const evidence = window.WWZPlayerEvidence.orderEvidence(order);
    const evidenceBlock = document.createElement('div'); evidenceBlock.className = 'wwz-player-evidence'; evidenceBlock.dataset.tone = evidence.tone;
    const evidenceTitle = document.createElement('strong'); evidenceTitle.textContent = evidence.label;
    const evidenceDetail = document.createElement('small'); evidenceDetail.textContent = evidence.detail;
    evidenceBlock.append(evidenceTitle,evidenceDetail); card.append(evidenceBlock);
    const coords=dashboardOrderCoordinates(order); if(coords){ const location=document.createElement('div'); location.className='shop-order-location'; const div=document.createElement('div'); const label=document.createElement('span'); label.textContent=order.delivery?.location?.name||'Delivery coordinates'; const strong=document.createElement('strong'); strong.textContent=coords; div.append(label,strong); const button=document.createElement('button'); button.type='button'; button.className='secondary-action compact-action'; button.textContent='Copy coordinates'; button.addEventListener('click',async()=>{ try{await navigator.clipboard.writeText(coords);button.textContent='Copied';}catch{button.textContent='Copy failed';}window.setTimeout(()=>button.textContent='Copy coordinates',1200);}); location.append(div,button); card.append(location); }
    if(order.buyer_note){ const note=document.createElement('div'); note.className='shop-order-note'; note.textContent=`Your note · ${order.buyer_note}`; card.append(note); }
    if(order.fulfilment_note){ const note=document.createElement('div'); note.className='shop-order-note update'; note.textContent=`Order update · ${order.fulfilment_note}`; card.append(note); }
    const footer=document.createElement('div'); footer.className='shop-order-footer'; const updated=document.createElement('span'); updated.textContent=`Updated ${formatAccountDate(order.updated_at||order.created_at)}`; const total=document.createElement('strong'); total.textContent=formatMoney(order.total_price); footer.append(updated,total); card.append(footer);
    shopOrderList.append(card);
  });
  if (shopOrderEmpty) shopOrderEmpty.hidden = safeOrders.length !== 0;
};

const applyShopPayload = (payload, { member = false } = {}) => {
  const settings = payload?.settings || {};
  shopPurchasesEnabled = Boolean(settings.enabled);
  shopItems = Array.isArray(payload?.items) ? payload.items : [];
  setText('[data-shop-title]', settings.title || 'Survivor shop.');
  setText('[data-shop-description]', settings.description || 'Spend your verified community balance on approved goods and services.');
  setText('[data-shop-instructions]', settings.purchase_instructions || 'Railway prepares paid orders automatically for the next server restart.');
  setText('[data-shop-item-count]', String(shopItems.length));
  if (shopManualCount) shopManualCount.textContent = String(shopItems.filter((item) => item.delivery_type !== 'event').length);
  if (shopEventCount) shopEventCount.textContent = String(shopItems.filter((item) => item.delivery_type === 'event').length);
  setText('[data-shop-status-label]', settings.enabled ? 'Shop open' : 'Purchases paused');
  setStatusClass(document.querySelector('[data-shop-status-badge]'), settings.enabled ? 'online' : 'unavailable');
  populateShopCategories();
  if (member) {
    shopOrderGuest?.setAttribute('hidden', '');
    if (!payload.linked) {
      shopOrderUnlinked?.removeAttribute('hidden');
      shopOrderContent?.setAttribute('hidden', '');
      setText('[data-shop-wallet]', 'PSN link required');
      setText('[data-shop-bank]', 'PSN link required');
      setText('[data-shop-open-orders]', '—');
    } else {
      shopOrderUnlinked?.setAttribute('hidden', '');
      shopOrderContent?.removeAttribute('hidden');
      memberShopOrders = mergeShopOrderPortfolio(payload.orders, payload.rental_portfolio);
      const portfolioNotice = document.querySelector('[data-rental-portfolio-notice]');
      if (portfolioNotice) {
        portfolioNotice.hidden = !payload.rental_portfolio?.truncated;
        portfolioNotice.textContent = portfolioNotice.hidden ? '' : 'The latest 250 ongoing rentals are shown; older rental records remain stored.';
      }
      shopCashBalance = Math.max(0, Number(payload.balance) || 0); shopBankBalance = Math.max(0, Number(payload.bank_balance) || 0);
      setText('[data-shop-wallet]', formatMoney(shopCashBalance));
      setText('[data-shop-bank]', formatMoney(shopBankBalance));
      setText('[data-shop-open-orders]', String(memberShopOrders.filter((order) => ['pending', 'processing'].includes(order.status)).length));
      renderMemberShopOrders(memberShopOrders);
      const rentalSummary = payload.rental_portfolio?.summary;
      if (rentalSummary) setText('[data-shop-orders-rental-summary]', String(Number(rentalSummary.active || 0)));
    }
  }
  normalizeDashboardShopCart();
  renderShopCatalogue(); renderDashboardShopCart();
};

const ensureShopPreviewRuntime = async () => {
  try {
    await window.WWZLazyAssets?.ensureShopWikiPreviews?.();
  } catch {
    // Generic category previews remain available if the optional wiki helper fails.
  }
};

// Protect the shop against old requests arriving after PvE/PvP or Discord account changes.
// Coalesce simultaneous tab/refetch requests into one follow-up instead of
// queuing an unbounded chain of 250ms retry timers.
const shopSelectedServerKey = () => String(window.WWZServerContext?.getSelectedServer?.()?.key || '');
const shopReadScope = (token) => ({ epoch: shopRequestEpoch, serverKey: shopSelectedServerKey(), token });
const shopScopeCurrent = (scope) => scope.epoch === shopRequestEpoch
  && scope.serverKey === shopSelectedServerKey()
  && scope.token === storageGet(AUTH_SESSION_KEY);

const loadPublicShop = async () => {
  if (shopRequestInProgress) { shopRefreshPending = true; return false; }
  const scope = shopReadScope(storageGet(AUTH_SESSION_KEY));
  if (!scope.serverKey) return false;
  shopRequestInProgress = true;
  refreshShopButton?.setAttribute('disabled', '');
  try {
    await ensureShopPreviewRuntime();
    const response = await authFetch(SHOP_CATALOGUE_URL, { headers: { Accept: 'application/json' } });
    const payload = await response.json().catch(() => ({}));
    if (!shopScopeCurrent(scope)) return false;
    if (!response.ok || payload.status !== 'ok') throw new Error(payload.message || 'Shop unavailable');
    applyShopPayload(payload);
    if (shopError) shopError.hidden = true;
    return true;
  } catch (error) {
    if (shopScopeCurrent(scope) && shopError) shopError.hidden = false;
    return false;
  } finally {
    if (shopScopeCurrent(scope)) {
      shopRequestInProgress = false;
      refreshShopButton?.removeAttribute('disabled');
      if (shopRefreshPending) {
        shopRefreshPending = false;
        void (storageGet(AUTH_SESSION_KEY) ? loadMemberShop() : loadPublicShop());
      }
    }
  }
};

const loadMemberShop = async (sessionToken = storageGet(AUTH_SESSION_KEY)) => {
  if (!sessionToken) return false;
  if (shopRequestInProgress) { shopRefreshPending = true; return false; }
  const scope = shopReadScope(sessionToken);
  if (!scope.serverKey || !shopScopeCurrent(scope)) return false;
  shopRequestInProgress = true;
  refreshShopButton?.setAttribute('disabled', '');
  refreshShopOrdersButton?.setAttribute('disabled', '');
  try {
    await ensureShopPreviewRuntime();
    const response = await authFetch(ACCOUNT_SHOP_URL, {
      headers: { Accept: 'application/json', Authorization: `Bearer ${sessionToken}` }
    });
    const payload = await response.json().catch(() => ({}));
    if (!shopScopeCurrent(scope)) return false;
    // Server-specific denials never invalidate global Discord authentication.
    if (response.status === 401 || response.status === 403) {
      throw new Error(payload.message || 'Shop access is unavailable for this server.');
    }
    if (!response.ok || payload.status !== 'ok') throw new Error(payload.message || 'Shop unavailable');
    applyShopPayload(payload, { member: true });
    void loadDeliveryLocations(sessionToken, { quiet: true });
    if (shopError) shopError.hidden = true;
    return true;
  } catch (error) {
    if (shopScopeCurrent(scope) && shopError) shopError.hidden = false;
    return false;
  } finally {
    if (shopScopeCurrent(scope)) {
      shopRequestInProgress = false;
      refreshShopButton?.removeAttribute('disabled');
      refreshShopOrdersButton?.removeAttribute('disabled');
      if (shopRefreshPending) {
        shopRefreshPending = false;
        void loadMemberShop(storageGet(AUTH_SESSION_KEY));
      }
    }
  }
};

shopModeButtons.forEach((button) => button.addEventListener('click', () => {
  shopCatalogueMode = button.dataset.shopMode === 'event' ? 'event' : 'manual';
  shopModeButtons.forEach((entry) => { const active = entry === button; entry.classList.toggle('active', active); entry.setAttribute('aria-selected', String(active)); });
  if (shopSearch) shopSearch.value = '';
  if (shopCategory) shopCategory.value = 'all';
  populateShopCategories();
  setText('[data-shop-mode-label]', shopCatalogueMode === 'event' ? 'Event items' : 'Items');
  setText('[data-shop-mode-help]', shopCatalogueMode === 'event' ? 'Price per restart · exact coordinates' : 'Automatic item catalogue');
  renderShopCatalogue();
}));
shopSearch?.addEventListener('input', renderShopCatalogue);
shopCategory?.addEventListener('change', renderShopCatalogue);
refreshShopButton?.addEventListener('click', () => storageGet(AUTH_SESSION_KEY) ? loadMemberShop() : loadPublicShop());
refreshShopOrdersButton?.addEventListener('click', () => loadMemberShop());
shopPurchaseCancelButtons.forEach((button) => button.addEventListener('click', () => { if (!shopPurchaseInProgress) { shopPurchaseDialog?.close?.(); shopCartCheckout = false; selectedShopItem = null; } }));
shopPurchaseForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const sessionToken = storageGet(AUTH_SESSION_KEY);
  if (!sessionToken || (!selectedShopItem && !shopCartCheckout) || shopPurchaseInProgress) return;
  shopPurchaseInProgress = true;
  let checkoutRequestSent = false;
  confirmShopPurchaseButton?.setAttribute('disabled', '');
  showShopInlineMessage(shopPurchaseMessage, 'Railway is validating stock, purchase limits and your selected payment source.', 'info');
  try {
    const purchaseRequest = (() => {
      const paymentMethod = shopPaymentMethod?.value === 'bank' ? 'bank' : 'cash';
      const needsDelivery = shopCartCheckout || selectedShopItem?.delivery_type === 'event' || selectedShopItem?.requires_coordinates;
      const delivery = needsDelivery ? (() => {
        if (!shopCoordinateConfirm?.checked) throw new Error('Confirm that you checked the in-game coordinates.');
        if (shopDeliveryLocation?.value) return { location_id: Number(shopDeliveryLocation.value) };
        if (shopCartCheckout && !shopDeliveryX?.value && !shopDeliveryZ?.value) return null;
        const value = { x: shopDeliveryX?.value, y: shopDeliveryY?.value, z: shopDeliveryZ?.value, rotation: shopDeliveryRotation?.value || 0,
          save_location: shopCartCheckout ? false : Boolean(shopSaveLocation?.checked), location_name: shopCartCheckout ? '' : (shopSaveLocationName?.value.trim() || '') };
        if (!value.x || value.y === '' || !value.z) throw new Error('Enter complete X, Y and Z coordinates.');
        if (value.save_location && !value.location_name) throw new Error('Name the saved location before continuing.');
        return value;
      })() : null;
      if (shopCartCheckout) return {
        items: dashboardCartDeliveryPlan.lines(delivery),
        buyer_note: shopPurchaseNote?.value.trim() || '',
        payment_method: paymentMethod, delivery
      };
      return {
        item_id: Number(selectedShopItem.item_id),
        quantity: selectedShopItem.delivery_type === 'event' ? 1 : Number(shopPurchaseQuantity?.value || 1),
        event_restarts: selectedShopItem.delivery_type === 'event' ? Number(shopPurchaseQuantity?.value || 1) : 1,
        buyer_note: shopPurchaseNote?.value.trim() || '', payment_method: paymentMethod,
        delivery: (selectedShopItem.delivery_type === 'event' || selectedShopItem.requires_coordinates) ? delivery : null
      };
    })();
    // Reuse the same checkout key for the same account, server and request.
    // Only a confirmed success should release the key for a new purchase.
    const purchaseKey = window.WWZCheckoutIdempotency.prepare({
      server: window.WWZServerContext?.getSelectedServer?.(),
      identity: authenticatedUser?.user?.id || authenticatedUser?.user?.discord_id,
      request: purchaseRequest
    });
    const checkoutBody = {
      ...purchaseRequest, purchase_key: purchaseKey,
      ...(shopCartCheckout ? { checkout_key: purchaseKey } : {})
    };
    checkoutRequestSent = true;
    const response = await protectedActionFetch(ACCOUNT_SHOP_PURCHASE_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Bearer ${sessionToken}` },
      body: JSON.stringify(checkoutBody)
    });
    const payload = await response.json().catch(() => ({}));
    // A rejected checkout never revokes the shared OAuth session or clears
    // the cart; the backend still enforces stock, roles and payment safety.
    if (response.status === 401 || response.status === 403) {
      throw new Error(payload.message || 'Checkout is not permitted for this server.');
    }
    if (!response.ok) throw new Error(payload.message || 'The purchase could not be completed.');
    window.WWZCheckoutIdempotency.clear(purchaseKey);
    showShopInlineMessage(shopPurchaseMessage, payload.message || 'Order placed.', 'success');
    if (shopCartCheckout) clearDashboardShopCart();
    await loadMemberShop(sessionToken);
    window.setTimeout(() => { shopPurchaseDialog?.close?.(); shopCartCheckout = false; }, 900);
  } catch (error) {
    showShopInlineMessage(shopPurchaseMessage, (error.message || 'The purchase could not be completed.') +
      (checkoutRequestSent ? ' Check My Orders before changing your cart. Retrying the same checkout keeps the original payment key.' : ''));
  } finally {
    shopPurchaseInProgress = false;
    confirmShopPurchaseButton?.removeAttribute('disabled');
  }
});

const adminShopActionButton = (label, action, order, danger = false) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `${danger ? 'primary-action danger-action' : 'secondary-action'} compact-action`;
  button.textContent = label;
  button.addEventListener('click', () => {
    selectedShopOrder = order;
    selectedShopOrderAction = action;
    shopOrderActionForm?.reset();
    const hideActionNote = ['cancel', 'refund'].includes(action);
    if (shopOrderActionNoteField) shopOrderActionNoteField.hidden = hideActionNote;
    if (shopOrderActionNote) {
      shopOrderActionNote.required = false;
      shopOrderActionNote.minLength = 0;
      shopOrderActionNote.value = '';
      shopOrderActionNote.placeholder = 'Optional processing or fulfilment note.';
    }
    if (shopOrderActionNoteLabel) shopOrderActionNoteLabel.textContent = 'Action note';
    if (shopOrderActionNoteHelp) shopOrderActionNoteHelp.textContent = 'Optional for processing and fulfilment';
    setText('[data-shop-order-action-title]', `${label} order #${order.order_id}?`);
    setText('[data-shop-order-action-target]', `${order.buyer.psn_id} · ${order.quantity} × ${order.item.name}`);
    setText('[data-shop-order-action-detail]', `${formatMoney(order.total_price)} · ${shopStatusLabel(order.status)}`);
    setText('[data-shop-order-action-warning]', ['cancel', 'refund'].includes(action) ? 'Full economy refund and stock restoration' : 'Permanent order audit entry');
    showShopInlineMessage(shopOrderActionMessage, '');
    if (typeof shopOrderActionDialog?.showModal === 'function') shopOrderActionDialog.showModal();
    else shopOrderActionDialog?.setAttribute('open', '');
  });
  return button;
};

const renderAdminShopOrders = (payload) => {
  if (!adminShopOrderList) return;
  adminShopOrderList.replaceChildren();
  const summary = payload?.summary || {};
  const traderSummary = payload?.trader_ticket_summary || {};
  const traderTickets = Array.isArray(payload?.trader_tickets) ? payload.trader_tickets : [];
  const combinedOpen = Number(summary.open || 0) + Number(traderSummary.open || 0);
  ['pending', 'processing', 'fulfilled', 'refunded', 'cancelled'].forEach((key) => setText(`[data-admin-shop-${key}]`, String(Number(summary[key] || 0))));
  setText('[data-admin-shop-open]', String(combinedOpen));
  if (shopOrderNavBadge) {
    shopOrderNavBadge.textContent = String(combinedOpen);
    shopOrderNavBadge.hidden = combinedOpen === 0;
  }

  traderTickets.forEach((ticket) => {
    const card = document.createElement('article');
    card.className = 'shop-order-card admin-order';
    const heading = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = `Trader Ticket #${ticket.ticket_number} · ${ticket.opener_name} · ${ticket.subject}`;
    const status = document.createElement('span');
    status.className = `shop-order-status ${ticket.status}`;
    status.textContent = titleCaseState(ticket.status || 'open');
    heading.append(title, status);

    const detail = document.createElement('p');
    detail.textContent = ticket.description || 'No trader-order details were provided.';
    const meta = document.createElement('small');
    meta.textContent = `${titleCaseState(ticket.priority || 'normal')} priority · ${ticket.tag || 'Uncategorised'} · ${formatAccountDate(ticket.created_at)}${ticket.claimed_by ? ` · Claimed by ${ticket.claimed_by}` : ''}`;
    card.append(heading, detail, meta);

    if (ticket.discord_url) {
      const actions = document.createElement('div');
      actions.className = 'heading-actions';
      const open = document.createElement('a');
      open.className = 'secondary-action compact-action';
      open.href = ticket.discord_url;
      open.target = '_blank';
      open.rel = 'noopener noreferrer';
      open.textContent = 'Open Discord Ticket';
      actions.append(open);
      card.append(actions);
    }
    adminShopOrderList.append(card);
  });

  const orders = Array.isArray(payload?.orders) ? payload.orders : [];
  orders.forEach((order) => {
    const card = document.createElement('article');
    card.className = 'shop-order-card admin-order';
    const heading = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = order.delivery_type === 'event' ? `#${order.order_id} · ${order.buyer.psn_id} · ${Number(order.event_restarts || 1).toLocaleString()} restart(s) · ${order.item.name}` : `#${order.order_id} · ${order.buyer.psn_id} · ${order.quantity} × ${order.item.name}`;
    const status = document.createElement('span');
    status.className = `shop-order-status ${order.status}`;
    status.textContent = shopStatusLabel(order.status);
    heading.append(title, status);
    const detail = document.createElement('p');
    detail.textContent = `${formatMoney(order.total_price)} · ${order.buyer.discord_name} · ${formatAccountDate(order.created_at)}`;
    const actions = document.createElement('div');
    actions.className = 'heading-actions';
    if (order.status === 'pending') {
      actions.append(adminShopActionButton('Start processing', 'start_processing', order));
      actions.append(adminShopActionButton('Cancel & refund', 'cancel', order, true));
    } else if (order.status === 'processing') {
      actions.append(adminShopActionButton('Mark fulfilled', 'fulfill', order));
      actions.append(adminShopActionButton('Cancel & refund', 'cancel', order, true));
    } else if (order.status === 'fulfilled') {
      actions.append(adminShopActionButton('Refund order', 'refund', order, true));
    }
    card.append(heading, detail);
    if (order.item.fulfilment_instructions) {
      const instructions = document.createElement('small');
      instructions.textContent = `Fulfilment instructions: ${order.item.fulfilment_instructions}`;
      card.append(instructions);
    }
    if (order.buyer_note) {
      const note = document.createElement('small');
      note.textContent = `Buyer note: ${order.buyer_note}`;
      card.append(note);
    }
    if (actions.childElementCount) card.append(actions);
    adminShopOrderList.append(card);
  });
  if (adminShopOrderEmpty) adminShopOrderEmpty.hidden = (orders.length + traderTickets.length) !== 0;
  if (adminShopOrderError) adminShopOrderError.hidden = true;
};

const loadAdminShopOrders = async (sessionToken = storageGet(AUTH_SESSION_KEY)) => {
  if (!sessionToken || !hasServerActionAccess() || adminShopRequestInProgress) return false;
  const epoch = ++adminShopRequestEpoch;
  const serverKey = shopSelectedServerKey();
  const view = String(adminShopOrderScope?.value || 'open');
  const isCurrent = () => epoch === adminShopRequestEpoch &&
    shopSelectedServerKey() === serverKey && storageGet(AUTH_SESSION_KEY) === sessionToken &&
    view === String(adminShopOrderScope?.value || 'open');
  adminShopRequestInProgress = true;
  refreshAdminShopOrdersButton?.setAttribute('disabled', '');
  try {
    const scope = encodeURIComponent(view);
    const response = await authFetch(`${ADMIN_SHOP_ORDERS_URL}?status=${scope}&limit=75`, {
      headers: { Accept: 'application/json', Authorization: `Bearer ${sessionToken}` }
    });
    const payload = await response.json().catch(() => ({}));
    if (!isCurrent()) return false;
    if (handleAdminPlayerAuthorizationResponse(response, payload, { actionRequest: false })) return false;
    if (!response.ok || payload.status !== 'ok') throw new Error(payload.message || 'Orders unavailable');
    renderAdminShopOrders(payload);
    return true;
  } catch (error) {
    if (isCurrent() && adminShopOrderError) adminShopOrderError.hidden = false;
    return false;
  } finally {
    if (epoch === adminShopRequestEpoch) {
      adminShopRequestInProgress = false;
      refreshAdminShopOrdersButton?.removeAttribute('disabled');
    }
  }
};
adminShopOrderScope?.addEventListener('change', () => {
  adminShopRequestEpoch += 1;
  adminShopRequestInProgress = false;
  void loadAdminShopOrders();
});
refreshAdminShopOrdersButton?.addEventListener('click', () => loadAdminShopOrders());
shopOrderActionCancelButtons.forEach((button) => button.addEventListener('click', () => { if (!shopOrderActionInProgress) shopOrderActionDialog?.close?.(); }));
shopOrderActionForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const sessionToken = storageGet(AUTH_SESSION_KEY);
  if (!sessionToken || !selectedShopOrder || !selectedShopOrderAction || shopOrderActionInProgress) return;
  shopOrderActionInProgress = true;
  confirmShopOrderActionButton?.setAttribute('disabled', '');
  showShopInlineMessage(shopOrderActionMessage, 'Railway is updating the order and economy audit.', 'info');
  try {
    const response = await protectedActionFetch(ADMIN_SHOP_ORDER_ACTION_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Bearer ${sessionToken}` },
      body: JSON.stringify({ order_id: selectedShopOrder.order_id, action: selectedShopOrderAction, note: shopOrderActionNote?.value.trim() || '' })
    });
    const payload = await response.json().catch(() => ({}));
    if (handleAdminPlayerAuthorizationResponse(response, payload, { actionRequest: true })) return;
    if (!response.ok) throw new Error(payload.message || 'The order could not be updated.');
    showShopInlineMessage(shopOrderActionMessage, payload.message || 'Order updated.', 'success');
    await Promise.all([loadAdminShopOrders(sessionToken), loadDeliveryQueue(sessionToken), loadMemberShop(sessionToken)]);
    window.setTimeout(() => shopOrderActionDialog?.close?.(), 800);
  } catch (error) {
    showShopInlineMessage(shopOrderActionMessage, error.message || 'The order could not be updated.');
  } finally {
    shopOrderActionInProgress = false;
    confirmShopOrderActionButton?.removeAttribute('disabled');
  }
});

const ownerShopEditButton = (item) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'table-button';
  button.textContent = 'Edit';
  button.addEventListener('click', () => openShopItemEditor(item));
  return button;
};

const performOwnerCatalogueAction = async (body, { confirmText = '', messageElement = ownerShopSyncMessage } = {}) => {
  const sessionToken = storageGet(AUTH_SESSION_KEY);
  if (!sessionToken || dashboardAccessLevel !== 'owner' || ownerShopRequestInProgress) return null;
  if (confirmText && !window.confirm(confirmText)) return null;
  ownerShopRequestInProgress = true;
  try {
    const response = await protectedActionFetch(OWNER_SHOP_CATALOGUE_ACTION_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Bearer ${sessionToken}` },
      body: JSON.stringify(body || {})
    });
    const payload = await response.json().catch(() => ({}));
    if (handleAdminPlayerAuthorizationResponse(response, payload, { actionRequest: true })) return null;
    if (!response.ok) throw new Error(payload.message || 'The catalogue action could not be completed.');
    showShopInlineMessage(messageElement, payload.message || 'Catalogue updated.', 'success');
    ownerShopRequestInProgress = false;
    await Promise.all([loadOwnerShopConfig(sessionToken), loadMemberShop(sessionToken)]);
    return payload;
  } catch (error) {
    showShopInlineMessage(messageElement, error.message || 'The catalogue action could not be completed.');
    return null;
  } finally {
    ownerShopRequestInProgress = false;
  }
};

const ownerShopDeleteButton = (item) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'secondary-action compact-action';
  const synced = Boolean(String(item?.source_key || '').trim());
  button.textContent = synced ? 'Delete & Exclude' : 'Delete';
  button.title = synced ? 'Delete this synced item and exclude its exact DayZ classname from future syncs.' : 'Delete this manually-created catalogue item.';
  button.addEventListener('click', () => performOwnerCatalogueAction(
    { action: synced ? 'delete_and_exclude' : 'delete_item', item_id: Number(item.item_id) },
    { confirmText: synced
      ? `Delete ${item.name} and exclude its exact DayZ classname from future catalogue syncs? Existing order history is retained.`
      : `Delete ${item.name} from the catalogue? Existing order history is retained.` }
  ));
  return button;
};

const ownerShopResetLabelButton = (item) => {
  if (!item?.source_key || !item?.label_override) return null;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'secondary-action compact-action';
  button.textContent = 'Use Synced Label';
  button.title = 'Clear the Owner label override so the next/current sync can use the generated label and category.';
  button.addEventListener('click', () => performOwnerCatalogueAction(
    { action: 'reset_label_sync', item_id: Number(item.item_id) },
    { confirmText: `Clear the custom name/category override for ${item.name}?` }
  ));
  return button;
};

const renderOwnerShopSyncExclusions = () => {
  if (!ownerShopExclusionList) return;
  ownerShopExclusionList.replaceChildren();
  const exclusions = Array.isArray(ownerShopSyncExclusions) ? ownerShopSyncExclusions : [];
  if (ownerShopExclusionCount) ownerShopExclusionCount.textContent = `${exclusions.length.toLocaleString()} exclusion${exclusions.length === 1 ? '' : 's'}`;
  exclusions.forEach((entry) => {
    const row = document.createElement('div');
    row.className = 'shop-discount-row';
    const copy = document.createElement('div');
    const strong = document.createElement('strong');
    const code = document.createElement('code');
    code.textContent = String(entry.pattern || '');
    strong.append(code);
    const small = document.createElement('small');
    small.textContent = String(entry.reason || 'No reason supplied.');
    copy.append(strong, small);
    const actions = document.createElement('div');
    actions.className = 'heading-actions';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'secondary-action compact-action';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => performOwnerCatalogueAction(
      { action: 'remove_exclusion', pattern: String(entry.pattern || '') },
      { confirmText: `Remove catalogue sync exclusion ${entry.pattern}? This does not automatically re-enable previously hidden items.`, messageElement: ownerShopExclusionMessage }
    ));
    actions.append(remove);
    row.append(copy, actions);
    ownerShopExclusionList.append(row);
  });
  if (ownerShopExclusionEmpty) ownerShopExclusionEmpty.hidden = exclusions.length !== 0;
};

const populateOwnerShopCategories = () => {
  [[ownerShopCategory, 'manual'], [ownerEventCategory, 'event']].forEach(([select, type]) => {
    if (!select) return;
    const selected = select.value || 'all';
    select.replaceChildren();
    const all = document.createElement('option'); all.value = 'all'; all.textContent = 'All categories'; select.append(all);
    [...new Set(ownerShopItems.filter((item) => (item.fulfilment_type === 'event' ? 'event' : 'manual') === type).map((item) => String(item.category)))].sort().forEach((category) => { const option = document.createElement('option'); option.value = category; option.textContent = category; select.append(option); });
    select.value = [...select.options].some((option) => option.value === selected) ? selected : 'all';
  });
};

const renderOwnerPager = (container, summary, total, page, setPage, label) => {
  if (!container) return;
  const pages = Math.max(1, Math.ceil(total / OWNER_SHOP_PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pages);
  const start = total ? (current - 1) * OWNER_SHOP_PAGE_SIZE + 1 : 0;
  const end = Math.min(total, current * OWNER_SHOP_PAGE_SIZE);
  if (summary) summary.textContent = total ? `${start.toLocaleString()}–${end.toLocaleString()} of ${total.toLocaleString()} ${label}` : `0 ${label}`;
  container.replaceChildren();
  if (pages <= 1) return current;
  const make = (text, target, disabled = false) => { const button=document.createElement('button'); button.type='button'; button.textContent=text; button.disabled=disabled; button.addEventListener('click',()=>{ if(disabled)return; setPage(target); renderOwnerShopItems(); }); return button; };
  container.append(make('Previous', current-1, current===1));
  const marker=document.createElement('span'); marker.textContent=`Page ${current.toLocaleString()} / ${pages.toLocaleString()}`; container.append(marker);
  container.append(make('Next', current+1, current===pages));
  return current;
};

const getOwnerManualFilteredItems = () => {
  const query = String(ownerShopSearch?.value || '').trim().toLowerCase();
  const category = ownerShopCategory?.value || 'all';
  const status = ownerShopStatus?.value || 'all';
  const source = ownerShopSource?.value || 'all';
  return ownerShopItems.filter((item) => {
    if (item.fulfilment_type === 'event') return false;
    if (category !== 'all' && item.category !== category) return false;
    if (status === 'active' && !item.active) return false;
    if (status === 'inactive' && item.active) return false;
    const synced = Boolean(String(item.source_key || '').trim());
    if (source === 'synced' && !synced) return false;
    if (source === 'manual' && synced) return false;
    if (!query) return true;
    const haystack = [
      item.item_id, item.name, item.sku, item.category, item.source_key,
      ...(Array.isArray(item.types) ? item.types : []),
    ].join(' ').toLowerCase();
    return haystack.includes(query);
  });
};

// Curated vehicle lineup, grouped by model, then by colour. Does not
// alter real DayZ classnames, prices, delivery templates or database order.
const WWZ_VEHICLE_LINEUP = [
  ['motorbike01', 'janamoped', 'motorbike1'], // Jana mopeds
  ['motorbike02', 'endurodirtbike', 'motorbike2'], // Dirt bikes
  ['offroadhatchback', 'ada4x4'], // Ada 4x4
  ['hatchback02', 'gunter2'], // Gunter 2
  ['sedan02', 'sarka120'], // Sarka 120
  ['civiliansedan', 'olga24'], // Olga 24
  ['truck01covered', 'm3scovered'], // M3S truck
  ['offroad02', 'm1025'] // M1025 military vehicle
];
const WWZ_VEHICLE_COLOUR_ORDER = [
  'standard', 'red', 'blue', 'green', 'yellow', 'black', 'grey',
  'gray', 'white', 'orange', 'wine', 'beige', 'brown'
];
const wwzVehicleSortKey = (item) => {
  const profile = String(item?.delivery_profile?.child_type || item?.child_type || '');
  const description = String(item?.description || '');
  const classnameInDescription = description.match(/\(([A-Za-z0-9_]+)\)/)?.[1] || '';
  const name = String(item?.name || '');
  const classText = [profile, classnameInDescription, item?.source_key || '', item?.sku || '', name]
    .join(' ').toLowerCase().replace(/[^a-z0-9]/g, '');
  const model = WWZ_VEHICLE_LINEUP.findIndex((aliases) => aliases.some((alias) => classText.includes(alias)));
  // Prefer human-friendly colour names; the classname is retained as fallback.
  const colorText = `${name} ${profile} ${classnameInDescription}`.toLowerCase();
  const color = WWZ_VEHICLE_COLOUR_ORDER.findIndex((value) =>
    new RegExp(`\\b${value}\\b`, 'i').test(colorText.replace(/_/g, ' '))
  );
  const baseClass = profile || classnameInDescription;
  const isBaseModel = ['OffroadHatchback', 'Hatchback_02', 'Sedan_02', 'CivilianSedan', 'Truck_01_Covered']
    .some((classname) => classname.toLowerCase() === baseClass.toLowerCase());
  return [model < 0 ? WWZ_VEHICLE_LINEUP.length : model,
    color < 0 ? (isBaseModel ? 0 : WWZ_VEHICLE_COLOUR_ORDER.length + 1) : color + 1];
};
const compareWWZVehicleLineup = (a, b) => {
  const first = wwzVehicleSortKey(a), second = wwzVehicleSortKey(b);
  return first[0] - second[0] || first[1] - second[1]
    || String(a?.name || '').localeCompare(String(b?.name || ''), undefined, { numeric: true, sensitivity: 'base' })
    || Number(a?.item_id || 0) - Number(b?.item_id || 0);
};

const getOwnerEventFilteredItems = () => {
  const query = String(ownerEventSearch?.value || '').trim().toLowerCase();
  const category = ownerEventCategory?.value || 'all';
  return ownerShopItems.filter((item) => item.fulfilment_type === 'event'
    && (category === 'all' || item.category === category)
    && (!query || `${item.item_id} ${item.name} ${item.sku} ${item.category} ${item.delivery_profile?.child_type || ''}`.toLowerCase().includes(query)))
    .sort(compareWWZVehicleLineup);
};

const readOwnerBulkAction = ({ strict = false } = {}) => {
  const choice = String(ownerShopBulkAction?.value || '');
  const raw = ownerShopBulkValue?.value ?? '';
  const number = raw === '' ? NaN : Number(raw);
  const requireNumber = (label, minimum, maximum) => {
    if (!Number.isInteger(number) || number < minimum || number > maximum) {
      if (strict) throw new Error(`${label} must be a whole number between ${minimum.toLocaleString()} and ${maximum.toLocaleString()}.`);
      return null;
    }
    return number;
  };
  switch (choice) {
    case 'enable': return { action: 'set_active', value: true, description: 'enable selected items' };
    case 'disable': return { action: 'set_active', value: false, description: 'disable selected items' };
    case 'set_price': {
      const value = requireNumber('Price', 0, 1_000_000_000); if (value == null) return null;
      return { action: 'set_price', value, description: `set price to ${formatMoney(value)}` };
    }
    case 'increase_price_pct': {
      const value = requireNumber('Price increase', 1, 1000); if (value == null) return null;
      return { action: 'adjust_price_percent', value, description: `increase prices by ${value}%` };
    }
    case 'decrease_price_pct': {
      const value = requireNumber('Price decrease', 1, 100); if (value == null) return null;
      return { action: 'adjust_price_percent', value: -value, description: `decrease prices by ${value}%` };
    }
    case 'set_stock': {
      const value = requireNumber('Stock', 0, 1_000_000); if (value == null) return null;
      return { action: 'set_stock', value, description: `set stock to ${value.toLocaleString()}` };
    }
    case 'unlimited_stock': return { action: 'set_stock', value: null, description: 'set unlimited stock' };
    case 'set_max_per_order': {
      const value = requireNumber('Maximum per order', 1, 100); if (value == null) return null;
      return { action: 'set_max_per_order', value, description: `set maximum per order to ${value}` };
    }
    case 'set_max_per_player': {
      const value = requireNumber('Maximum per player', 1, 1_000_000); if (value == null) return null;
      return { action: 'set_max_per_player', value, description: `set player limit to ${value.toLocaleString()}` };
    }
    case 'unlimited_max_per_player': return { action: 'set_max_per_player', value: null, description: 'remove the lifetime player limit' };
    case 'set_purchase_window': {
      const value = requireNumber('Maximum purchases', 1, 10_000); if (value == null) return null;
      const periodValue = Number(ownerShopBulkSecondary?.value || 0);
      const unit = Number(ownerShopBulkPeriodUnit?.value || 3600);
      const seconds = periodValue * unit;
      if (!Number.isInteger(periodValue) || periodValue < 1 || !Number.isInteger(seconds) || seconds < 1 || seconds > 31_536_000) {
        if (strict) throw new Error('Purchase-limit period must be between 1 second and 365 days.');
        return null;
      }
      const global = Boolean(ownerShopBulkShared?.checked);
      return {
        action: 'set_purchase_window', value, secondary_value: seconds,
        shared_across_players: global,
        description: `limit purchases to ${value.toLocaleString()} per ${periodValue.toLocaleString()} ${ownerShopBulkPeriodUnit?.selectedOptions?.[0]?.textContent?.toLowerCase() || 'hours'}${global ? ' globally' : ' per player'}`,
      };
    }
    case 'clear_purchase_window': return { action: 'clear_purchase_window', description: 'clear the timed purchase limit' };
    default: return null;
  }
};

const syncOwnerBulkFields = () => {
  const choice = String(ownerShopBulkAction?.value || '');
  const labels = {
    set_price: 'Price', increase_price_pct: 'Increase by %', decrease_price_pct: 'Decrease by %',
    set_stock: 'Stock quantity', set_max_per_order: 'Maximum per order', set_max_per_player: 'Maximum per player',
    set_purchase_window: 'Maximum purchases',
  };
  const needsValue = Object.hasOwn(labels, choice);
  if (ownerShopBulkValueField) ownerShopBulkValueField.hidden = !needsValue;
  if (ownerShopBulkValueLabel) ownerShopBulkValueLabel.textContent = labels[choice] || 'Value';
  if (ownerShopBulkSecondaryField) ownerShopBulkSecondaryField.hidden = choice !== 'set_purchase_window';
  if (ownerShopBulkSharedField) ownerShopBulkSharedField.hidden = choice !== 'set_purchase_window';
  if (ownerShopBulkValue) {
    const limits = {
      set_price: [0, 1_000_000_000], increase_price_pct: [1, 1000], decrease_price_pct: [1, 100],
      set_stock: [0, 1_000_000], set_max_per_order: [1, 100], set_max_per_player: [1, 1_000_000],
      set_purchase_window: [1, 10_000],
    }[choice];
    if (limits) { ownerShopBulkValue.min = String(limits[0]); ownerShopBulkValue.max = String(limits[1]); ownerShopBulkValue.step = '1'; }
  }
};

const renderOwnerBulkState = (filteredItems, pageItems) => {
  const validManualIds = new Set(ownerShopItems.filter((item) => item.fulfilment_type !== 'event').map((item) => Number(item.item_id)));
  ownerShopSelectedIds = new Set([...ownerShopSelectedIds].filter((id) => validManualIds.has(Number(id))));
  const selectedItems = ownerShopItems.filter((item) => item.fulfilment_type !== 'event' && ownerShopSelectedIds.has(Number(item.item_id)));
  if (ownerShopBulkCount) ownerShopBulkCount.textContent = `${selectedItems.length.toLocaleString()} selected`;
  if (ownerShopFilteredCount) ownerShopFilteredCount.textContent = `${filteredItems.length.toLocaleString()} filtered item${filteredItems.length === 1 ? '' : 's'}`;
  if (ownerShopSelectPageButton) {
    const pageSelected = pageItems.length > 0 && pageItems.every((item) => ownerShopSelectedIds.has(Number(item.item_id)));
    ownerShopSelectPageButton.textContent = pageSelected ? 'Unselect This Page' : 'Select This Page';
    ownerShopSelectPageButton.disabled = pageItems.length === 0 || ownerShopBulkInProgress;
  }
  if (ownerShopSelectFilteredButton) ownerShopSelectFilteredButton.disabled = filteredItems.length === 0 || ownerShopBulkInProgress;
  if (ownerShopClearSelectionButton) ownerShopClearSelectionButton.disabled = selectedItems.length === 0 || ownerShopBulkInProgress;

  syncOwnerBulkFields();
  let action = null;
  try { action = readOwnerBulkAction(); } catch (_error) { action = null; }
  if (!selectedItems.length) {
    if (ownerShopBulkPreviewTitle) ownerShopBulkPreviewTitle.textContent = 'Select catalogue items to begin.';
    if (ownerShopBulkPreviewCopy) ownerShopBulkPreviewCopy.textContent = 'Use the row checkboxes, Select This Page, or Select All Filtered.';
  } else {
    const categories = [...new Set(selectedItems.map((item) => String(item.category)))];
    const imported = selectedItems.filter((item) => Boolean(String(item.source_key || '').trim())).length;
    if (ownerShopBulkPreviewTitle) ownerShopBulkPreviewTitle.textContent = `${selectedItems.length.toLocaleString()} item${selectedItems.length === 1 ? '' : 's'} selected${action ? ` · ${action.description}` : ''}`;
    if (ownerShopBulkPreviewCopy) ownerShopBulkPreviewCopy.textContent = `${categories.length.toLocaleString()} categor${categories.length === 1 ? 'y' : 'ies'} · ${imported.toLocaleString()} DayZ-synced · ${(selectedItems.length - imported).toLocaleString()} manual. ${action ? 'Railway will validate every selected item again before committing.' : 'Choose one bulk action to continue.'}`;
  }
  if (ownerShopApplyBulkButton) {
    ownerShopApplyBulkButton.disabled = ownerShopBulkInProgress || !selectedItems.length || !action;
    ownerShopApplyBulkButton.textContent = selectedItems.length ? `Apply to ${selectedItems.length.toLocaleString()} Item${selectedItems.length === 1 ? '' : 's'}` : 'Apply Bulk Change';
  }
};

const renderOwnerShopItems = () => {
  if (!ownerShopItemList) return;
  ownerShopItemList.replaceChildren();
  if (ownerEventItemList) ownerEventItemList.replaceChildren();
  const manualItems = getOwnerManualFilteredItems();
  const eventItems = getOwnerEventFilteredItems();
  ownerShopPage = renderOwnerPager(ownerShopPagination, ownerShopPageSummary, manualItems.length, ownerShopPage, (value) => { ownerShopPage = value; }, 'items');
  ownerEventPage = renderOwnerPager(ownerEventPagination, ownerEventPageSummary, eventItems.length, ownerEventPage, (value) => { ownerEventPage = value; }, 'rentals');
  const manualPageItems = manualItems.slice((ownerShopPage - 1) * OWNER_SHOP_PAGE_SIZE, ownerShopPage * OWNER_SHOP_PAGE_SIZE);
  const eventPageItems = eventItems.slice((ownerEventPage - 1) * OWNER_SHOP_PAGE_SIZE, ownerEventPage * OWNER_SHOP_PAGE_SIZE);
  const manualFragment = document.createDocumentFragment();
  const eventFragment = document.createDocumentFragment();

  manualPageItems.forEach((item) => {
    const row = document.createElement('tr');
    if (ownerShopSelectedIds.has(Number(item.item_id))) row.classList.add('shop-bulk-row-selected');
    const selectCell = document.createElement('td'); selectCell.className = 'shop-bulk-checkbox-column';
    const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.className = 'shop-bulk-row-checkbox'; checkbox.setAttribute('aria-label', `Select ${item.name}`); checkbox.checked = ownerShopSelectedIds.has(Number(item.item_id));
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) ownerShopSelectedIds.add(Number(item.item_id));
      else ownerShopSelectedIds.delete(Number(item.item_id));
      row.classList.toggle('shop-bulk-row-selected', checkbox.checked);
      refreshOwnerBulkState();
    });
    selectCell.append(checkbox);
    const itemCell = document.createElement('td'); const strong = document.createElement('strong'); strong.textContent = `#${item.item_id} · ${item.name}`; const small = document.createElement('small'); small.textContent = item.sku; const typeSmall = document.createElement('small'); typeSmall.className = 'muted-label'; typeSmall.textContent = `${(item.types || []).join(', ') || 'No classname'}${item.classname_override ? ' · Owner override' : ''}`; itemCell.append(strong, document.createElement('br'), small, document.createElement('br'), typeSmall);
    const category = document.createElement('td'); category.textContent = item.category;
    const scope = document.createElement('td'); scope.textContent = String(item.catalogue_scope || 'local').toLowerCase() === 'global' ? 'Global' : 'Local';
    const price = document.createElement('td'); price.textContent = formatMoney(item.price);
    const stock = document.createElement('td'); stock.textContent = item.stock_quantity == null ? 'Unlimited' : String(item.stock_quantity);
    const limits = document.createElement('td'); limits.textContent = `${item.max_per_order}/order · ${item.max_per_player == null ? 'No player limit' : `${item.max_per_player}/player`}`;
    const state = document.createElement('td'); const pill = document.createElement('span'); pill.className = `table-status ${item.active ? 'online' : 'offline'}`; pill.textContent = item.active ? 'Active' : 'Inactive'; state.append(pill);
    const action = document.createElement('td'); const actionButtons = document.createElement('div'); actionButtons.className = 'heading-actions'; actionButtons.append(ownerShopEditButton(item)); const resetLabel = ownerShopResetLabelButton(item); if (resetLabel) actionButtons.append(resetLabel); actionButtons.append(ownerShopDeleteButton(item)); action.append(actionButtons);
    row.append(selectCell, itemCell, category, scope, price, stock, limits, state, action);
    manualFragment.append(row);
  });

  eventPageItems.forEach((item) => {
    const profile = item.delivery_profile || {};
    const row = document.createElement('tr'); const name = document.createElement('td'); const strong = document.createElement('strong'); strong.textContent = `#${item.item_id} · ${item.name}`; const small = document.createElement('small'); small.textContent = item.sku; name.append(strong, document.createElement('br'), small);
    const category = document.createElement('td'); category.textContent = item.category; const child = document.createElement('td'); child.textContent = `${profile.child_type || 'Missing profile'}${item.classname_override ? ' · Owner type override' : ''}`; const price = document.createElement('td'); price.textContent = `${formatMoney(item.price)} / restart`; const restarts = document.createElement('td'); restarts.textContent = `${Number(profile.minimum_restarts || 1).toLocaleString()}–${Number(profile.maximum_restarts || 30000).toLocaleString()}`; const approval = document.createElement('td'); approval.textContent = 'Automatic queue'; const state = document.createElement('td'); const pill = document.createElement('span'); pill.className = `table-status ${item.active ? 'online' : 'offline'}`; pill.textContent = item.active ? 'Active' : 'Inactive'; state.append(pill); const action = document.createElement('td'); const actionButtons = document.createElement('div'); actionButtons.className = 'heading-actions'; actionButtons.append(ownerShopEditButton(item)); const resetLabel = ownerShopResetLabelButton(item); if (resetLabel) actionButtons.append(resetLabel); actionButtons.append(ownerShopDeleteButton(item)); action.append(actionButtons); row.append(name, category, child, price, restarts, approval, state, action); eventFragment.append(row);
  });
  ownerShopItemList.append(manualFragment);
  ownerEventItemList?.append(eventFragment);
  renderOwnerBulkState(manualItems, manualPageItems);
  if (ownerShopEmpty) ownerShopEmpty.hidden = manualItems.length !== 0;
  if (ownerEventItemEmpty) ownerEventItemEmpty.hidden = eventItems.length !== 0;
};

const ownerBulkCurrentPageItems = () => {
  const filtered = getOwnerManualFilteredItems();
  const pages = Math.max(1, Math.ceil(filtered.length / OWNER_SHOP_PAGE_SIZE));
  const current = Math.min(Math.max(1, ownerShopPage), pages);
  return filtered.slice((current - 1) * OWNER_SHOP_PAGE_SIZE, current * OWNER_SHOP_PAGE_SIZE);
};

const refreshOwnerBulkState = () => {
  renderOwnerBulkState(getOwnerManualFilteredItems(), ownerBulkCurrentPageItems());
};

ownerShopSelectPageButton?.addEventListener('click', () => {
  const pageItems = ownerBulkCurrentPageItems();
  const allSelected = pageItems.length > 0 && pageItems.every((item) => ownerShopSelectedIds.has(Number(item.item_id)));
  pageItems.forEach((item) => { if (allSelected) ownerShopSelectedIds.delete(Number(item.item_id)); else ownerShopSelectedIds.add(Number(item.item_id)); });
  renderOwnerShopItems();
});
ownerShopSelectFilteredButton?.addEventListener('click', () => {
  getOwnerManualFilteredItems().forEach((item) => ownerShopSelectedIds.add(Number(item.item_id)));
  renderOwnerShopItems();
});
ownerShopClearSelectionButton?.addEventListener('click', () => { ownerShopSelectedIds.clear(); renderOwnerShopItems(); });
ownerShopBulkAction?.addEventListener('change', refreshOwnerBulkState);
[ownerShopBulkValue, ownerShopBulkSecondary, ownerShopBulkPeriodUnit, ownerShopBulkShared].forEach((field) => field?.addEventListener('input', refreshOwnerBulkState));
ownerShopBulkPeriodUnit?.addEventListener('change', refreshOwnerBulkState);
ownerShopBulkShared?.addEventListener('change', refreshOwnerBulkState);

ownerShopApplyBulkButton?.addEventListener('click', async () => {
  const sessionToken = storageGet(AUTH_SESSION_KEY);
  if (!sessionToken || dashboardAccessLevel !== 'owner' || ownerShopBulkInProgress) return;
  const selectedItems = ownerShopItems.filter((item) => item.fulfilment_type !== 'event' && ownerShopSelectedIds.has(Number(item.item_id)));
  if (!selectedItems.length) return;
  let action;
  try { action = readOwnerBulkAction({ strict: true }); } catch (error) { showShopInlineMessage(ownerShopBulkMessage, error.message || 'Complete the bulk action fields.'); return; }
  if (!action) { showShopInlineMessage(ownerShopBulkMessage, 'Choose a bulk action first.'); return; }
  const categoryCount = new Set(selectedItems.map((item) => String(item.category))).size;
  const confirmation = `Apply this bulk catalogue change?\n\n${selectedItems.length.toLocaleString()} item(s) across ${categoryCount.toLocaleString()} categor${categoryCount === 1 ? 'y' : 'ies'}\nAction: ${action.description}\n\nExisting orders are not rewritten.`;
  if (!window.confirm(confirmation)) return;
  ownerShopBulkInProgress = true;
  ownerShopApplyBulkButton.setAttribute('disabled', '');
  showShopInlineMessage(ownerShopBulkMessage, `Applying bulk change to ${selectedItems.length.toLocaleString()} item(s)…`, 'info');
  try {
    const response = await protectedActionFetch(OWNER_SHOP_BULK_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Bearer ${sessionToken}` },
      body: JSON.stringify({ item_ids: selectedItems.map((item) => Number(item.item_id)), ...action }),
    });
    const payload = await response.json().catch(() => ({}));
    if (handleAdminPlayerAuthorizationResponse(response, payload, { actionRequest: true })) return;
    if (!response.ok || payload.status !== 'ok') throw new Error(payload.message || 'Bulk catalogue change failed.');
    showShopInlineMessage(ownerShopBulkMessage, payload.message || 'Bulk catalogue change applied.', 'success');
    ownerShopSelectedIds.clear();
    await Promise.all([loadOwnerShopConfig(sessionToken), loadMemberShop(sessionToken)]);
  } catch (error) {
    showShopInlineMessage(ownerShopBulkMessage, error.message || 'Bulk catalogue change failed.');
  } finally {
    ownerShopBulkInProgress = false;
    ownerShopApplyBulkButton?.removeAttribute('disabled');
    renderOwnerShopItems();
  }
});

const setEventEditorStatus = (field, status, message, valid) => {
  if (field) field.setCustomValidity(valid ? '' : message);
  if (status) {
    status.textContent = message;
    status.classList.toggle('valid', valid);
    status.classList.toggle('invalid', !valid);
  }
};

const syncParsedEventFields = (parsed) => {
  const setValue = (selector, value) => { const field = document.querySelector(selector); if (field) field.value = String(value); };
  const setChecked = (selector, value) => { const field = document.querySelector(selector); if (field) field.checked = Boolean(value); };
  setValue('[data-shop-profile-child]', parsed.childType);
  setValue('[data-shop-profile-secondary]', parsed.secondary);
  setValue('[data-shop-profile-lifetime]', parsed.lifetime);
  setValue('[data-shop-profile-restock]', parsed.restock);
  setValue('[data-shop-profile-saferadius]', parsed.saferadius);
  setValue('[data-shop-profile-distanceradius]', parsed.distanceradius);
  setValue('[data-shop-profile-cleanupradius]', parsed.cleanupradius);
  setValue('[data-shop-profile-limit]', parsed.limit);
  setChecked('[data-shop-profile-deletable]', parsed.deletable);
  setChecked('[data-shop-profile-random]', parsed.initRandom);
  setChecked('[data-shop-profile-remove-damaged]', parsed.removeDamaged);
  if (shopEventChildReadout) shopEventChildReadout.value = parsed.childType;
};

const validateEventTemplateEditors = ({ throwOnError = false } = {}) => {
  let parsedEvent = null;
  let parsedZone = null;
  try {
    parsedEvent = parseEventXmlEditor(shopEventXml?.value || '');
    syncParsedEventFields(parsedEvent);
    setEventEditorStatus(shopEventXml, shopEventXmlStatus, `Valid event · child ${parsedEvent.childType}`, true);
  } catch (error) {
    if (shopEventChildReadout) shopEventChildReadout.value = 'Not detected';
    setEventEditorStatus(shopEventXml, shopEventXmlStatus, error.message || 'Event XML is invalid.', false);
    if (throwOnError) { shopEventXml?.focus(); throw error; }
  }
  try {
    parsedZone = parseEventZoneEditor(shopEventZone?.value || '');
    setEventEditorStatus(
      shopEventZone,
      shopEventZoneStatus,
      parsedZone ? 'Valid optional event zone.' : 'Optional zone omitted; the position entry will be created without a <zone>.',
      true
    );
  } catch (error) {
    setEventEditorStatus(shopEventZone, shopEventZoneStatus, error.message || 'Event Zone is invalid.', false);
    if (throwOnError) { shopEventZone?.focus(); throw error; }
  }
  if (throwOnError && !parsedEvent) throw new Error('Complete the Event XML field.');
  return { parsedEvent, parsedZone };
};

const updateEventEditorCounts = () => {
  if (shopEventXmlCount) shopEventXmlCount.textContent = `${String(shopEventXml?.value || '').length.toLocaleString()} / 20,000`;
  if (shopEventZoneCount) shopEventZoneCount.textContent = `${String(shopEventZone?.value || '').length.toLocaleString()} / 1,000`;
};

const copyEventEditor = async (field, status) => {
  const text = String(field?.value || '');
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    if (status) status.textContent = 'Copied to clipboard.';
  } catch (_error) {
    field?.select();
    document.execCommand?.('copy');
    if (status) status.textContent = 'Copied to clipboard.';
  }
};

const handleEventEditorTool = async (field, status, rootTag, action) => {
  try {
    if (action === 'copy') return copyEventEditor(field, status);
    if (action === 'clear') field.value = '';
    const emptyOptionalZone = rootTag === 'zone' && !String(field?.value || '').trim();
    if (action === 'format' && !emptyOptionalZone) field.value = formatXmlEditor(field.value, rootTag === 'event' ? 'Event XML' : 'Event Zone', rootTag);
    if (action === 'minify' && !emptyOptionalZone) field.value = minifyXmlEditor(field.value, rootTag === 'event' ? 'Event XML' : 'Event Zone', rootTag);
    updateEventEditorCounts();
    validateEventTemplateEditors();
    field.focus();
  } catch (error) {
    setEventEditorStatus(field, status, error.message || 'The XML could not be processed.', false);
    field?.focus();
  }
};

const populateShopItemRoleSelect = (selectedRoles = []) => {
  if (!shopItemRequiredRoles) return;
  const selected = new Set((Array.isArray(selectedRoles) ? selectedRoles : []).map((role) => String(role?.id || role?.role_id || role || '')));
  shopItemRequiredRoles.replaceChildren();
  ownerShopRoles.slice(0, 250).forEach((role) => {
    const option = document.createElement('option');
    option.value = String(role.id);
    option.textContent = String(role.name);
    option.selected = selected.has(String(role.id));
    shopItemRequiredRoles.append(option);
  });
  const help = shopItemRequiredRoles.closest('label')?.querySelector('small');
  if (help) help.textContent = `${shopItemRequiredRoles.selectedOptions.length} / 5 selected`;
};

const selectedShopItemRoles = () => [...(shopItemRequiredRoles?.selectedOptions || [])].slice(0, 5).map((option) => ({
  role_id: String(option.value), role_name: String(option.textContent || 'Discord role')
}));

const syncShopPurchaseWindow = () => {
  const enabled = Boolean(shopItemCooldownEnabled?.checked);
  if (shopPurchaseWindow) shopPurchaseWindow.hidden = !enabled;
  if (shopItemLimitGlobal) shopItemLimitGlobal.disabled = !enabled;
  [shopItemLimitCount, shopItemLimitSeconds].forEach((input) => {
    if (!input) return;
    input.disabled = !enabled;
    input.required = enabled;
  });
};

const syncShopItemDeliveryEditor = () => {
  const isEvent = shopItemDeliveryType?.value === 'event';
  shopEventProfileEditors.forEach((editor) => { editor.hidden = !isEvent; });
  document.querySelectorAll('[data-shop-event-profile] input, [data-shop-event-profile] select, [data-shop-event-profile] textarea').forEach((field) => {
    field.disabled = !isEvent;
  });
  shopManualOnlyFields.forEach((field) => { field.hidden = isEvent; });
  if (shopItemTypes) {
    shopItemTypes.disabled = isEvent;
    shopItemTypes.required = !isEvent;
  }
  const maxOrder = document.querySelector('[data-shop-item-max-order]');
  if (maxOrder) { maxOrder.disabled = isEvent; if (isEvent) maxOrder.value = '1'; }
  const isEditing = editingShopItemId != null;
  const editorName = String(document.querySelector('[data-shop-item-name]')?.value || '').trim();
  setText('[data-shop-item-dialog-title]', isEditing ? (isEvent ? 'Edit Event Item' : 'Edit Item') : (isEvent ? 'Create Event Item' : 'Create Item'));
  setText('[data-shop-builder-subtitle]', isEditing
    ? `Editing ${editorName || (isEvent ? 'event item' : 'shop item')}`
    : isEvent ? 'Create a restart-bound event item.' : 'Create a purchasable shop item.');
  setText('[data-shop-builder-kicker]', isEvent ? 'Event item' : 'Catalogue item');
  setText('[data-shop-builder-main-title]', isEvent ? 'Create Event Item' : 'Create Item');
  setText('[data-shop-price-label]', isEvent ? 'Price Per Restart' : 'Price');
  setText('[data-shop-builder-notice-title]', isEvent ? 'Configure an event the player can restart from the shop.' : 'Start with the fields players see first.');
  setText('[data-shop-builder-notice-copy]', isEvent ? 'Event XML, zone, category and restart bounds use the familiar DayZ event workflow.' : 'Name, price, types and category define what the player purchases.');
  setText('[data-save-shop-item]', isEditing ? 'Save changes' : 'Create');
  shopItemDialog?.classList.toggle('event-builder-mode', isEvent);
  if (isEvent) {
    if (shopEventXml && !shopEventXml.value.trim()) shopEventXml.value = DEFAULT_EVENT_XML;
    updateEventEditorCounts();
    validateEventTemplateEditors();
  }
  syncShopPurchaseWindow();
};

const openShopItemEditor = (item = null, { forceEvent = false } = {}) => {
  editingShopItemId = item?.item_id == null ? null : Number(item.item_id);
  shopItemForm?.reset();
  const profile = item?.delivery_profile || {};
  const isEventEditor = forceEvent || item?.fulfilment_type === 'event';
  if (shopItemDeliveryType) shopItemDeliveryType.value = isEventEditor ? 'event' : 'manual';
  const purchaseLimit = item?.purchase_limit || {};
  const values = {
    '[data-shop-item-sku]': item?.sku || '', '[data-shop-item-name]': item?.name || '',
    '[data-shop-item-category]': item?.category || (forceEvent ? 'Vehicles' : ''), '[data-shop-item-price]': item?.base_price || item?.price || '',
    '[data-shop-item-types]': Array.isArray(item?.types) ? item.types.join('\n') : '',
    '[data-shop-item-stock]': item?.stock_quantity ?? '', '[data-shop-item-max-order]': item?.max_per_order || 1,
    '[data-shop-item-max-player]': item?.max_per_player ?? '', '[data-shop-item-sort]': item?.sort_order || 0,
    '[data-shop-item-description]': item?.description || '', '[data-shop-item-preview-url]': item?.preview_image_url || '', '[data-shop-item-fulfilment]': item?.fulfilment_instructions || '',
    '[data-shop-profile-name]': profile.profile_name || '', '[data-shop-profile-child]': profile.child_type || '',
    '[data-shop-profile-secondary]': profile.secondary_event || '', '[data-shop-profile-lifetime]': profile.lifetime ?? 3888000,
    '[data-shop-profile-restock]': profile.restock ?? 0, '[data-shop-profile-min-restarts]': profile.minimum_restarts ?? 1, '[data-shop-profile-max-restarts]': profile.maximum_restarts ?? 30000, '[data-shop-profile-limit]': profile.event_limit || 'custom',
    '[data-shop-profile-saferadius]': profile.saferadius ?? 0, '[data-shop-profile-distanceradius]': profile.distanceradius ?? 0,
    '[data-shop-profile-cleanupradius]': profile.cleanupradius ?? 0, '[data-shop-profile-attachments]': profileListText(profile.attachments),
    '[data-shop-profile-cargo]': profileListText(profile.cargo),
    '[data-shop-item-limit-count]': purchaseLimit.max_purchases || 1,
    '[data-shop-item-limit-seconds]': purchaseLimit.per_seconds || 60,
    '[data-shop-event-xml]': isEventEditor ? (profile.event_xml || (item ? legacyEventXmlFromProfile(profile) : DEFAULT_EVENT_XML)) : '',
    '[data-shop-event-zone]': isEventEditor ? (profile.event_zone || '') : ''
  };
  Object.entries(values).forEach(([selector, value]) => { const element = document.querySelector(selector); if (element) element.value = String(value); });
  populateShopItemRoleSelect(item?.required_roles || []);
  if (shopItemRequireAllRoles) shopItemRequireAllRoles.checked = item?.require_all_roles !== false;
  if (shopItemCooldownEnabled) shopItemCooldownEnabled.checked = Boolean(item?.purchase_limit);
  if (shopItemLimitGlobal) shopItemLimitGlobal.checked = Boolean(purchaseLimit.shared_across_players);
  if (shopItemHidden) shopItemHidden.checked = item ? !Boolean(item.active) : false;
  const sourceBacked = Boolean(String(item?.source_key || '').trim());
  if (shopLabelOverrideField) shopLabelOverrideField.hidden = !sourceBacked;
  if (shopItemLabelOverride) shopItemLabelOverride.checked = sourceBacked && Boolean(item?.label_override);
  const catalogueScope = String(item?.catalogue_scope || 'local').toLowerCase();
  shopItemScopeInputs.forEach((input) => { input.checked = input.value === catalogueScope; });
  editingShopItemDiscounts = isEventEditor
    ? []
    : (Array.isArray(item?.discounts) ? item.discounts : []).map((entry) => ({
        role_id: String(entry.role_id || ''),
        role_name: String(entry.role_name || ''),
        amount: Number(entry.amount || 1),
        is_percentage: entry.is_percentage !== false,
        active: entry.active !== false
      }));
  renderShopItemDiscounts();
  const flagValues = {
    '[data-shop-profile-deletable]': profile.flags?.deletable ?? false,
    '[data-shop-profile-random]': profile.flags?.init_random ?? false,
    '[data-shop-profile-remove-damaged]': profile.flags?.remove_damaged ?? false
  };
  Object.entries(flagValues).forEach(([selector, value]) => { const element = document.querySelector(selector); if (element) element.checked = Boolean(value); });
  syncShopItemDeliveryEditor();
  updateEventEditorCounts();
  if (isEventEditor) validateEventTemplateEditors();
  showShopInlineMessage(shopItemMessage, '');
  if (typeof shopItemDialog?.showModal === 'function') shopItemDialog.showModal();
  else shopItemDialog?.setAttribute('open', '');
};

newShopItemButton?.addEventListener('click', () => openShopItemEditor());
newEventItemButton?.addEventListener('click', () => openShopItemEditor(null, { forceEvent: true }));
shopItemDeliveryType?.addEventListener('change', syncShopItemDeliveryEditor);
shopItemCooldownEnabled?.addEventListener('change', syncShopPurchaseWindow);
shopItemRequiredRoles?.addEventListener('change', () => populateShopItemRoleSelect(selectedShopItemRoles()));
shopEventXml?.addEventListener('input', () => { updateEventEditorCounts(); validateEventTemplateEditors(); });
shopEventChildReadout?.addEventListener('change', () => {
  const classname = String(shopEventChildReadout.value || '').trim();
  try {
    if (!shopEventXml?.value.trim()) throw new Error('Add Event XML before changing its DayZ classname.');
    shopEventXml.value = replaceEventXmlChildType(shopEventXml.value, classname);
    updateEventEditorCounts();
    validateEventTemplateEditors({ throwOnError: true });
    showShopInlineMessage(shopItemMessage, `Event child classname updated to ${classname}. Save the item to apply it.`, 'info');
  } catch (error) {
    showShopInlineMessage(shopItemMessage, error.message || 'The Event XML classname could not be updated.');
    validateEventTemplateEditors();
  }
});
shopEventZone?.addEventListener('input', () => { updateEventEditorCounts(); validateEventTemplateEditors(); });
shopEventXmlTools.forEach((button) => button.addEventListener('click', () => handleEventEditorTool(shopEventXml, shopEventXmlStatus, 'event', button.dataset.eventXmlAction)));
shopEventZoneTools.forEach((button) => button.addEventListener('click', () => handleEventEditorTool(shopEventZone, shopEventZoneStatus, 'zone', button.dataset.eventZoneAction)));
shopPriceQuickButtons.forEach((button) => button.addEventListener('click', () => {
  const input = document.querySelector('[data-shop-item-price]');
  if (input) { input.value = String(button.dataset.shopPriceValue || ''); input.focus(); }
}));
shopCategoryQuickButtons.forEach((button) => button.addEventListener('click', () => {
  const input = document.querySelector('[data-shop-item-category]');
  if (input) { input.value = String(button.dataset.shopCategoryValue || ''); input.focus(); }
}));
shopItemCancelButtons.forEach((button) => button.addEventListener('click', () => { if (!ownerShopRequestInProgress) shopItemDialog?.close?.(); }));

const renderShopItemDiscounts = () => {
  if (!shopItemDiscountList) return;
  shopItemDiscountList.replaceChildren();
  editingShopItemDiscounts.forEach((discount, index) => {
    const row = document.createElement('article');
    row.className = 'item-discount-row';

    const roleField = document.createElement('label');
    roleField.className = 'dialog-field item-discount-role';
    const roleLabel = document.createElement('span');
    roleLabel.textContent = 'Target role';
    const roleSelect = document.createElement('select');
    roleSelect.append(new Option('Select Discord role', ''));
    ownerShopRoles.forEach((role) => roleSelect.append(new Option(role.name, role.id)));
    roleSelect.value = String(discount.role_id || '');
    roleSelect.addEventListener('change', () => {
      const role = ownerShopRoles.find((entry) => String(entry.id) === roleSelect.value);
      editingShopItemDiscounts[index].role_id = roleSelect.value;
      editingShopItemDiscounts[index].role_name = role?.name || '';
    });
    roleField.append(roleLabel, roleSelect);

    const amountField = document.createElement('label');
    amountField.className = 'dialog-field item-discount-amount';
    const amountLabel = document.createElement('span');
    amountLabel.textContent = 'Amount';
    const amountInput = document.createElement('input');
    amountInput.type = 'number';
    amountInput.min = '1';
    amountInput.step = '1';
    amountInput.value = String(discount.amount || 1);
    amountInput.max = discount.is_percentage !== false ? '100' : '1000000000';
    amountInput.addEventListener('input', () => {
      editingShopItemDiscounts[index].amount = Number(amountInput.value || 0);
    });
    amountField.append(amountLabel, amountInput);

    const percentage = document.createElement('label');
    percentage.className = 'toggle-setting compact-toggle item-discount-toggle';
    const percentageInput = document.createElement('input');
    percentageInput.type = 'checkbox';
    percentageInput.checked = discount.is_percentage !== false;
    percentageInput.addEventListener('change', () => {
      editingShopItemDiscounts[index].is_percentage = percentageInput.checked;
      amountInput.max = percentageInput.checked ? '100' : '1000000000';
    });
    const percentageCopy = document.createElement('span');
    const percentageStrong = document.createElement('strong');
    percentageStrong.textContent = 'As percentage';
    const percentageSmall = document.createElement('small');
    percentageSmall.textContent = 'Turn off for a fixed-dollar reduction.';
    percentageCopy.append(percentageStrong, percentageSmall);
    percentage.append(percentageInput, percentageCopy);

    const active = document.createElement('label');
    active.className = 'toggle-setting compact-toggle item-discount-toggle';
    const activeInput = document.createElement('input');
    activeInput.type = 'checkbox';
    activeInput.checked = discount.active !== false;
    activeInput.addEventListener('change', () => {
      editingShopItemDiscounts[index].active = activeInput.checked;
    });
    const activeCopy = document.createElement('span');
    const activeStrong = document.createElement('strong');
    activeStrong.textContent = 'Active';
    const activeSmall = document.createElement('small');
    activeSmall.textContent = 'Available to matching members.';
    activeCopy.append(activeStrong, activeSmall);
    active.append(activeInput, activeCopy);

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'primary-action danger-action compact-action item-discount-remove';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => {
      editingShopItemDiscounts.splice(index, 1);
      renderShopItemDiscounts();
    });

    row.append(roleField, amountField, percentage, active, remove);
    shopItemDiscountList.append(row);
  });
  if (shopItemDiscountEmpty) shopItemDiscountEmpty.hidden = editingShopItemDiscounts.length !== 0;
  if (shopItemDiscountCount) shopItemDiscountCount.textContent = `${editingShopItemDiscounts.length} / 15`;
  if (addShopItemDiscountButton) addShopItemDiscountButton.disabled = editingShopItemDiscounts.length >= 15;
};

addShopItemDiscountButton?.addEventListener('click', () => {
  if (editingShopItemDiscounts.length >= 15) {
    showShopInlineMessage(shopItemMessage, 'A maximum of 15 role discounts is supported per item.');
    return;
  }
  editingShopItemDiscounts.push({
    role_id: '',
    role_name: '',
    amount: 10,
    is_percentage: true,
    active: true
  });
  renderShopItemDiscounts();
});

const populateOwnerShopRoleSelect = () => {
  if (!ownerShopRequiredRole) return;
  const selected = ownerShopRequiredRole.value || '';
  ownerShopRequiredRole.replaceChildren();
  const open = document.createElement('option'); open.value = ''; open.textContent = 'Anyone in the server'; ownerShopRequiredRole.append(open);
  ownerShopRoles.forEach((role) => {
    const option = document.createElement('option'); option.value = String(role.id); option.textContent = String(role.name); ownerShopRequiredRole.append(option);
  });
  ownerShopRequiredRole.value = [...ownerShopRequiredRole.options].some((option) => option.value === selected) ? selected : '';
};

const renderOwnerShopDiscounts = () => {
  if (!ownerShopDiscountList) return;
  ownerShopDiscountList.replaceChildren();
  ownerShopDiscounts.forEach((discount, index) => {
    const row = document.createElement('article'); row.className = 'shop-discount-row';
    const roleField = document.createElement('label'); roleField.className = 'dialog-field';
    const roleLabel = document.createElement('span'); roleLabel.textContent = 'Target role';
    const roleSelect = document.createElement('select');
    roleSelect.append(new Option('Select Discord role', ''));
    ownerShopRoles.forEach((role) => roleSelect.append(new Option(role.name, role.id)));
    roleSelect.value = String(discount.role_id || '');
    roleSelect.addEventListener('change', () => {
      const role = ownerShopRoles.find((entry) => String(entry.id) === roleSelect.value);
      ownerShopDiscounts[index].role_id = roleSelect.value;
      ownerShopDiscounts[index].role_name = role?.name || '';
    });
    roleField.append(roleLabel, roleSelect);
    const amountField = document.createElement('label'); amountField.className = 'dialog-field';
    const amountLabel = document.createElement('span'); amountLabel.textContent = 'Amount';
    const amountInput = document.createElement('input'); amountInput.type = 'number'; amountInput.min = '1'; amountInput.step = '1'; amountInput.value = String(discount.amount || 1);
    amountInput.addEventListener('input', () => { ownerShopDiscounts[index].amount = Number(amountInput.value || 0); });
    amountField.append(amountLabel, amountInput);
    const percentage = document.createElement('label'); percentage.className = 'toggle-setting compact-toggle';
    const percentageInput = document.createElement('input'); percentageInput.type = 'checkbox'; percentageInput.checked = discount.is_percentage !== false;
    percentageInput.addEventListener('change', () => {
      ownerShopDiscounts[index].is_percentage = percentageInput.checked;
      amountInput.max = percentageInput.checked ? '100' : '1000000000';
    });
    amountInput.max = percentageInput.checked ? '100' : '1000000000';
    const percentageCopy = document.createElement('span');
    const percentageStrong = document.createElement('strong'); percentageStrong.textContent = 'Percentage';
    const percentageSmall = document.createElement('small'); percentageSmall.textContent = 'Otherwise a fixed dollar reduction.';
    percentageCopy.append(percentageStrong, percentageSmall); percentage.append(percentageInput, percentageCopy);
    const active = document.createElement('label'); active.className = 'toggle-setting compact-toggle';
    const activeInput = document.createElement('input'); activeInput.type = 'checkbox'; activeInput.checked = discount.active !== false;
    activeInput.addEventListener('change', () => { ownerShopDiscounts[index].active = activeInput.checked; });
    const activeCopy = document.createElement('span');
    const activeStrong = document.createElement('strong'); activeStrong.textContent = 'Active';
    const activeSmall = document.createElement('small'); activeSmall.textContent = 'Applied automatically to matching members.';
    activeCopy.append(activeStrong, activeSmall); active.append(activeInput, activeCopy);
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'primary-action danger-action compact-action'; remove.textContent = 'Remove';
    remove.addEventListener('click', () => { ownerShopDiscounts.splice(index, 1); renderOwnerShopDiscounts(); });
    row.append(roleField, amountField, percentage, active, remove);
    ownerShopDiscountList.append(row);
  });
  if (ownerShopDiscountEmpty) ownerShopDiscountEmpty.hidden = ownerShopDiscounts.length !== 0;
};

addShopDiscountButton?.addEventListener('click', () => {
  if (ownerShopDiscounts.length >= 25) {
    showShopInlineMessage(ownerShopMessage, 'A maximum of 25 role discounts is supported.');
    return;
  }
  ownerShopDiscounts.push({ role_id: '', role_name: '', amount: 10, is_percentage: true, active: true });
  renderOwnerShopDiscounts();
});

const loadOwnerShopConfig = async (sessionToken = storageGet(AUTH_SESSION_KEY)) => {
  if (!sessionToken || dashboardAccessLevel !== 'owner' || ownerShopRequestInProgress) return false;
  ownerShopRequestInProgress = true;
  refreshShopConfigButton?.setAttribute('disabled', '');
  refreshShopSettingsButton?.setAttribute('disabled', '');
  try {
    await ensureShopPreviewRuntime();
    const response = await authFetch(OWNER_SHOP_CONFIG_URL, { headers: { Accept: 'application/json', Authorization: `Bearer ${sessionToken}` } });
    const payload = await response.json().catch(() => ({}));
    if (handleAdminPlayerAuthorizationResponse(response, payload, { actionRequest: false })) return false;
    if (!response.ok || payload.status !== 'ok') throw new Error(payload.message || 'Configuration unavailable');
    const settings = payload.settings || {};
    ownerShopRoles = Array.isArray(payload.roles) ? payload.roles : [];
    populateShopItemRoleSelect(selectedShopItemRoles());
    renderShopItemDiscounts();
    if (ownerShopEnabled) ownerShopEnabled.checked = Boolean(settings.enabled);
    if (ownerShopWebsiteEnabled) ownerShopWebsiteEnabled.checked = settings.website_enabled !== false;
    if (ownerShopTitle) ownerShopTitle.value = String(settings.title || '');
    if (ownerShopDescription) ownerShopDescription.value = String(settings.description || '');
    if (ownerShopInstructions) ownerShopInstructions.value = String(settings.purchase_instructions || '');
    if (ownerShopImageUrl) ownerShopImageUrl.value = String(settings.dashboard_image_url || '');
    if (ownerShopRestartMin) ownerShopRestartMin.value = String(settings.event_restart_min || 1);
    if (ownerShopRestartMax) ownerShopRestartMax.value = String(settings.event_restart_max || 30000);
    populateOwnerShopRoleSelect();
    if (ownerShopRequiredRole) ownerShopRequiredRole.value = String(settings.required_role?.id || '');
    ownerShopDiscounts = (Array.isArray(settings.discounts) ? settings.discounts : []).map((entry) => ({ ...entry }));
    renderOwnerShopDiscounts();
    ownerShopItems = Array.isArray(payload.items) ? payload.items : [];
    ownerShopSyncExclusions = Array.isArray(payload.sync_exclusions) ? payload.sync_exclusions : [];
    renderOwnerShopSyncExclusions();
    populateOwnerShopCategories();
    renderOwnerShopItems();
    if (ownerShopError) ownerShopError.hidden = true;
    return true;
  } catch (error) {
    if (ownerShopError) ownerShopError.hidden = false;
    return false;
  } finally {
    ownerShopRequestInProgress = false;
    refreshShopConfigButton?.removeAttribute('disabled');
    refreshShopSettingsButton?.removeAttribute('disabled');
  }
};
ownerShopSearch?.addEventListener('input', () => { ownerShopPage = 1; renderOwnerShopItems(); });
ownerEventSearch?.addEventListener('input', () => { ownerEventPage = 1; renderOwnerShopItems(); });
ownerShopCategory?.addEventListener('change', () => { ownerShopPage = 1; renderOwnerShopItems(); });
ownerShopStatus?.addEventListener('change', () => { ownerShopPage = 1; renderOwnerShopItems(); });
ownerShopSource?.addEventListener('change', () => { ownerShopPage = 1; renderOwnerShopItems(); });
ownerEventCategory?.addEventListener('change', () => { ownerEventPage = 1; renderOwnerShopItems(); });
refreshShopConfigButton?.addEventListener('click', () => loadOwnerShopConfig());
refreshShopSettingsButton?.addEventListener('click', () => loadOwnerShopConfig());
ownerShopAddExclusion?.addEventListener('click', async () => {
  const pattern = String(ownerShopExclusionPattern?.value || '').trim();
  const reason = String(ownerShopExclusionReason?.value || '').trim();
  if (!pattern) { showShopInlineMessage(ownerShopExclusionMessage, 'Enter an exact DayZ classname or wildcard pattern first.'); return; }
  const payload = await performOwnerCatalogueAction(
    { action: 'add_exclusion', pattern, reason },
    { confirmText: `Exclude ${pattern} from future DayZ catalogue syncs? Any matching source-backed shop entries will be hidden now.`, messageElement: ownerShopExclusionMessage }
  );
  if (payload) {
    if (ownerShopExclusionPattern) ownerShopExclusionPattern.value = '';
    if (ownerShopExclusionReason) ownerShopExclusionReason.value = '';
  }
});
saveShopSettingsButton?.addEventListener('click', async () => {
  const sessionToken = storageGet(AUTH_SESSION_KEY);
  if (!sessionToken || dashboardAccessLevel !== 'owner' || ownerShopRequestInProgress) return;
  ownerShopRequestInProgress = true;
  saveShopSettingsButton.setAttribute('disabled', '');
  showShopInlineMessage(ownerShopMessage, 'Saving shop settings…', 'info');
  try {
    const response = await protectedActionFetch(OWNER_SHOP_SETTINGS_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Bearer ${sessionToken}` },
      body: JSON.stringify({
        enabled: Boolean(ownerShopEnabled?.checked),
        website_enabled: Boolean(ownerShopWebsiteEnabled?.checked),
        title: ownerShopTitle?.value.trim() || '',
        description: ownerShopDescription?.value.trim() || '',
        purchase_instructions: ownerShopInstructions?.value.trim() || '',
        dashboard_image_url: ownerShopImageUrl?.value.trim() || '',
        required_role_id: ownerShopRequiredRole?.value || null,
        required_role_name: ownerShopRequiredRole?.selectedOptions?.[0]?.textContent || '',
        event_restart_min: Number(ownerShopRestartMin?.value || 1),
        event_restart_max: Number(ownerShopRestartMax?.value || 30000),
        discounts: ownerShopDiscounts.map((entry) => ({
          role_id: entry.role_id,
          role_name: entry.role_name,
          amount: Number(entry.amount || 0),
          is_percentage: entry.is_percentage !== false,
          active: entry.active !== false
        }))
      })
    });
    const payload = await response.json().catch(() => ({}));
    if (handleAdminPlayerAuthorizationResponse(response, payload, { actionRequest: true })) return;
    if (!response.ok) throw new Error(payload.message || 'Settings could not be saved.');
    showShopInlineMessage(ownerShopMessage, payload.message || 'Shop settings saved.', 'success');
    ownerShopRequestInProgress = false;
    await Promise.all([loadOwnerShopConfig(sessionToken), loadMemberShop(sessionToken)]);
  } catch (error) {
    showShopInlineMessage(ownerShopMessage, error.message || 'Settings could not be saved.');
  } finally {
    ownerShopRequestInProgress = false;
    saveShopSettingsButton.removeAttribute('disabled');
  }
});

syncDayzCatalogueButton?.addEventListener('click', async () => {
  const sessionToken = storageGet(AUTH_SESSION_KEY);
  if (!sessionToken || dashboardAccessLevel !== 'owner' || ownerShopRequestInProgress) return;
  if (!window.confirm('Sync the live DayZ types.xml and vehicle events into the Survivor Shop? Live classnames are authoritative, configured exclusions are skipped, Owner type/label overrides are preserved, and rental vehicle prices remain $1 per restart.')) return;
  ownerShopRequestInProgress = true;
  syncDayzCatalogueButton.setAttribute('disabled', '');
  showShopInlineMessage(ownerShopSyncMessage, 'Reading live DayZ Central Economy files and synchronising the catalogue…', 'info');
  try {
    const response = await window.WWZHttp.request(OWNER_SHOP_SYNC_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Bearer ${sessionToken}` },
      body: '{}'
    }, 120_000);
    const payload = await response.json().catch(() => ({}));
    if (handleAdminPlayerAuthorizationResponse(response, payload, { actionRequest: true })) return;
    if (!response.ok) throw new Error(payload.message || 'Catalogue sync failed.');
    const summary = payload.summary || {};
    const repaired = Number(summary.item_classnames_corrected || 0) + Number(summary.rental_classnames_corrected || 0) + Number(summary.profile_classnames_corrected || 0);
    const unresolved = Number(summary.unresolved_classname_entries || 0);
    const excluded = Number(summary.excluded_types_skipped || 0) + Number(summary.excluded_vehicles_skipped || 0);
    const deactivated = Number(summary.excluded_deactivated || 0);
    const labels = Number(summary.labels_corrected || 0);
    showShopInlineMessage(ownerShopSyncMessage, `${payload.message || 'DayZ catalogue synced.'} ${Number(summary.items_existing || 0).toLocaleString()} existing item(s) preserved; ${Number(summary.rentals_existing || 0).toLocaleString()} existing rental(s) preserved; ${repaired.toLocaleString()} classname value(s) repaired; ${labels.toLocaleString()} synced label(s) refreshed; ${excluded.toLocaleString()} excluded live type(s) skipped${deactivated ? `; ${deactivated.toLocaleString()} matching existing item(s) hidden` : ''}${unresolved ? `; ${unresolved.toLocaleString()} unresolved value(s) need Owner review` : ''}.`, unresolved ? 'info' : 'success');
    // The Owner loader refuses to run while a write is flagged in progress.
    // Release the lock BEFORE fetching updated catalogue state; otherwise the
    // user continues to see items deleted by the successful sync.
    ownerShopRequestInProgress = false;
    await Promise.all([loadOwnerShopConfig(sessionToken), loadMemberShop(sessionToken)]);
  } catch (error) {
    const timedOut = error?.name === 'AbortError' || /aborted|timeout/i.test(String(error?.message || ''));
    showShopInlineMessage(ownerShopSyncMessage, timedOut
      ? 'The catalogue request exceeded 120 seconds. Railway may still be importing. Refresh the catalogue and verify its contents before attempting another sync.'
      : (error.message || 'Catalogue sync failed.'));
  } finally {
    ownerShopRequestInProgress = false;
    syncDayzCatalogueButton.removeAttribute('disabled');
  }
});

shopItemForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const sessionToken = storageGet(AUTH_SESSION_KEY);
  if (!sessionToken || dashboardAccessLevel !== 'owner' || ownerShopRequestInProgress) return;
  ownerShopRequestInProgress = true;
  document.querySelector('[data-save-shop-item]')?.setAttribute('disabled', '');
  showShopInlineMessage(shopItemMessage, 'Saving catalogue item…', 'info');
  const value = (selector) => document.querySelector(selector)?.value ?? '';
  try {
    const isEvent = shopItemDeliveryType?.value === 'event';
    if (isEvent) validateEventTemplateEditors({ throwOnError: true });
    const name = String(value('[data-shop-item-name]')).trim();
    const types = isEvent ? [] : parseShopItemTypes(value('[data-shop-item-types]'));
    if (!isEvent && !types.length) throw new Error('Add at least one DayZ classname to Types.');
    const sku = String(value('[data-shop-item-sku]')).trim() || generatedShopSku(name, isEvent);
    const description = String(value('[data-shop-item-description]')).trim() || `${name} catalogue item.`;
    const eventGroup = String(value('[data-shop-profile-name]')).trim() || name;
    const response = await protectedActionFetch(OWNER_SHOP_ITEM_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Bearer ${sessionToken}` },
      body: JSON.stringify({
        item_id: editingShopItemId, sku, name,
        category: value('[data-shop-item-category]') || (isEvent ? 'Events' : 'Other'), price: value('[data-shop-item-price]'),
        types,
        required_roles: selectedShopItemRoles(),
        require_all_roles: Boolean(shopItemRequireAllRoles?.checked),
        purchase_limit_count: shopItemCooldownEnabled?.checked ? value('[data-shop-item-limit-count]') : '',
        purchase_limit_seconds: shopItemCooldownEnabled?.checked ? value('[data-shop-item-limit-seconds]') : '',
        purchase_limit_global: Boolean(shopItemCooldownEnabled?.checked && shopItemLimitGlobal?.checked),
        catalogue_scope: isEvent ? 'local' : (shopItemScopeInputs.find((input) => input.checked)?.value || 'local'),
        label_override: Boolean(shopItemLabelOverride?.checked),
        discounts: isEvent ? [] : editingShopItemDiscounts.map((entry) => ({
          role_id: String(entry.role_id || ''),
          role_name: String(entry.role_name || ''),
          amount: Number(entry.amount || 0),
          is_percentage: entry.is_percentage !== false,
          active: entry.active !== false
        })),
        stock_quantity: value('[data-shop-item-stock]'), max_per_order: isEvent ? 1 : value('[data-shop-item-max-order]'),
        max_per_player: isEvent ? '' : value('[data-shop-item-max-player]'), sort_order: value('[data-shop-item-sort]'),
        description, preview_image_url: value('[data-shop-item-preview-url]'), fulfilment_instructions: value('[data-shop-item-fulfilment]'),
        fulfilment_type: isEvent ? 'event' : 'manual',
        delivery_profile: isEvent ? {
          profile_name: eventGroup, child_type: value('[data-shop-profile-child]'),
          secondary_event: value('[data-shop-profile-secondary]'), lifetime: value('[data-shop-profile-lifetime]'),
          restock: value('[data-shop-profile-restock]'), minimum_restarts: value('[data-shop-profile-min-restarts]'), maximum_restarts: value('[data-shop-profile-max-restarts]'), event_limit: value('[data-shop-profile-limit]'),
          saferadius: value('[data-shop-profile-saferadius]'), distanceradius: value('[data-shop-profile-distanceradius]'),
          cleanupradius: value('[data-shop-profile-cleanupradius]'), attachments: parseProfileList(value('[data-shop-profile-attachments]')),
          cargo: parseProfileList(value('[data-shop-profile-cargo]')),
          event_xml: value('[data-shop-event-xml]'), event_zone: value('[data-shop-event-zone]'),
          requires_approval: false,
          deletable: Boolean(document.querySelector('[data-shop-profile-deletable]')?.checked),
          init_random: Boolean(document.querySelector('[data-shop-profile-random]')?.checked),
          remove_damaged: Boolean(document.querySelector('[data-shop-profile-remove-damaged]')?.checked)
        } : null,
        active: !Boolean(shopItemHidden?.checked)
      })
    });
    const payload = await response.json().catch(() => ({}));
    if (handleAdminPlayerAuthorizationResponse(response, payload, { actionRequest: true })) return;
    if (!response.ok) throw new Error(payload.message || 'The item could not be saved.');
    showShopInlineMessage(shopItemMessage, payload.message || 'Item saved.', 'success');
    ownerShopRequestInProgress = false;
    await Promise.all([loadOwnerShopConfig(sessionToken), loadMemberShop(sessionToken)]);
    window.setTimeout(() => shopItemDialog?.close?.(), 800);
  } catch (error) {
    showShopInlineMessage(shopItemMessage, error.message || 'The item could not be saved.');
  } finally {
    ownerShopRequestInProgress = false;
    document.querySelector('[data-save-shop-item]')?.removeAttribute('disabled');
  }
});

const activateShopView = ({ view = '', section = '' } = {}) => {
  const token = storageGet(AUTH_SESSION_KEY);
  if (view === 'shop') token ? loadMemberShop(token) : loadPublicShop();
  if (view === 'staff' && section === 'shop-orders') loadAdminShopOrders(token);
  if (view === 'shopadmin') loadOwnerShopConfig(token);
};

window.WWZShopController = Object.freeze({
  activate: activateShopView,
  reset: resetShopPanels,
});
window.__wwzShopControllerReady = true;
window.addEventListener('wwz:serverchange', () => {
  shopRequestEpoch += 1;
  adminShopRequestEpoch += 1;
  shopRequestInProgress = false;
  adminShopRequestInProgress = false;
  shopRefreshPending = false;
  shopItems = [];
  resetShopPanels();
  refreshShopButton?.removeAttribute('disabled');
  refreshShopOrdersButton?.removeAttribute('disabled');
  refreshAdminShopOrdersButton?.removeAttribute('disabled');
  if (shopError) shopError.hidden = true;
  if (adminShopOrderList) adminShopOrderList.replaceChildren();
  loadDashboardShopCart(); renderDashboardShopCart();
  if (shopCoordinateMapInstance) {
    shopCoordinateMapInstance.destroy();
    shopCoordinateMapInstance = null;
    ensureShopCoordinateMap()?.invalidateSize();
    updateCoordinateMarker();
  }
});
window.addEventListener('wwz:restartstatus', (event) => {
  shopRestartOperations = event.detail && typeof event.detail === 'object' ? event.detail : null;
  if (memberShopOrders.length) renderMemberShopOrders(memberShopOrders);
});
shopRestartOperations = window.WWZShopRestartOperations || null;
window.addEventListener('wwz:authchange', () => {
  shopRequestEpoch += 1;
  adminShopRequestEpoch += 1;
  shopRequestInProgress = false;
  adminShopRequestInProgress = false;
  shopRefreshPending = false;
  memberShopOrders = [];
  resetShopPanels();
});
loadDashboardShopCart(); renderDashboardShopCart();
