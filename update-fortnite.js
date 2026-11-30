'use strict';

/* November reference update. The original chat and token state remain shared. */
(() => {
  const mediaRoot = 'upd-fn--';
  const mediaUrl = name => new URL(mediaRoot + name, document.baseURI).href;
  const previousDetail = detail;
  const previousSummaryCard = summaryCard;
  const previousTabletShop = tabletShop;
  const previousCatalog = tabletCatalog.slice();
  let updatedCatalog = [];
  let catalogFailed = false;
  let selectedCatalogPage = 0;
  let selectedMode = 'Build, Solo';

  summaryCard = function updatedSummaryCard(name, target, run) {
    if (name !== 'V-Bucks') {previousSummaryCard(name, target, run);return;}
    const box = sheet('V-Bucks');
    box.append(make('p', '', '2,000 V-Bucks'), action(target, run, 'gold-button'));
  };

  modeMenu = function updatedModeMenu() {
    const box = sheet('Battle Royale');
    box.append(make('p', '', selectedMode));
    const choices = make('div', 'updated-category-list');
    for (const mode of ['Build, Solo', 'Build, Duos', 'Build, Trios', 'Build, Squads']) {
      const button = action(mode, () => {selectedMode = mode;tabletLobby();}, 'soft-button');
      button.setAttribute('aria-pressed', String(mode === selectedMode));
      choices.append(button);
    }
    box.append(choices, action('Play', () => hasPirateToken() && !claimed ? unlock() : discovery(), 'gold-button'));
  };

  Object.assign(remoteMedia, {
    'assets/tablet/boot-logo.webp': mediaRoot + 'fortnite-epic.jpg',
    'assets/tablet/boot-load.webp': mediaRoot + 'fortnite-loading.jpg',
    'assets/tablet/lobby.webp': mediaRoot + 'fortnite-lobby.jpg',
    'assets/tablet/lobby-motion.mp4': mediaRoot + 'fortnite-lobby-loop.mp4'
  });

  function movie(name, {loop = false, className = '', poster = ''} = {}) {
    const film = make('video', className);
    film.muted = film.defaultMuted = true;
    film.playsInline = true;
    film.loop = loop;
    film.preload = 'auto';
    film.disablePictureInPicture = true;
    film.setAttribute('playsinline', '');
    film.setAttribute('aria-hidden', 'true');
    if (poster) film.poster = mediaUrl(poster);
    film.src = mediaUrl(name);
    return film;
  }

  function newScene(name, image) {
    scene(name);
    stage.classList.add('recorded-scene', 'tablet-frame', 'fortnite-updated');
    stage.style.backgroundImage = 'url("' + mediaUrl(image) + '")';
    fitViewport();
    paintSceneEdges();
  }

  async function bootClip(name, fallback, step, version, maximum) {
    if (sceneVersion !== version) return;
    const boot = $('boot');
    boot.dataset.step = step;
    $('bootArt').src = mediaUrl(fallback);
    const film = movie(name, {className: 'updated-boot-film', poster: fallback});
    boot.append(film);
    await new Promise(resolve => {
      let complete = false;
      const finish = () => {
        if (complete) return;
        complete = true;
        clearTimeout(timeout);
        film.pause();
        film.remove();
        resolve();
      };
      const timeout = setTimeout(finish, maximum);
      film.onended = finish;
      film.onerror = () => setTimeout(finish, 500);
      film.play().catch(() => setTimeout(finish, 700));
    });
  }

  launch = async function updatedLaunch() {
    goldMotion.warm();
    $('boot').querySelectorAll('.updated-boot-film').forEach(film => {film.pause();film.remove();});
    $('boot').classList.add('fortnite-updated-boot');
    $('bootArt').src = mediaUrl('fortnite-epic.jpg');
    show('boot');
    const version = sceneVersion;
    await bootClip('fortnite-boot.mp4', 'fortnite-epic.jpg', 'epic', version, 6500);
    if (sceneVersion !== version) return;
    await bootClip('fortnite-loading.mp4', 'fortnite-loading.jpg', 'loading', version, 8500);
    if (sceneVersion !== version) return;
    show('game');
    if (hasPirateToken() && !claimed) unlock();
    else tabletLobby();
  };
  $('appGame').onclick = launch;

  const navActions = [
    ['Search', searchShop], ['Favorites', locker], ['Play', () => tabletLobby()],
    ['Discover', () => discovery()], ['Shop', () => tabletShop(0)], ['Locker', locker],
    ['Passes', passes], ['Quests', quests],
    ['Compete', () => summaryCard('Compete', 'View quests', quests)],
    ['Career', () => summaryCard('Career', 'Locker', locker)],
    ['V-Bucks', () => summaryCard('V-Bucks', 'Shop', () => tabletShop(0))]
  ];
  tabletNav = function updatedTabletNav() {
    const centers = [4.65, 9.8, 14.85, 19.85, 24.85, 29.95, 35, 40, 45.1, 50, 55.1];
    navActions.forEach(([label, run], i) => spot(label, centers[i] - 2.35, 0, 4.7, 9.3, run));
    spot('Profile', 93.4, 0, 5.8, 9.5, gameProfile);
  };

  function news() {
    newScene('updated-news', 'fortnite-news.jpg');
    spot('Dismiss', 13.7, 56.4, 25, 7, () => tabletLobby());
  }

  function discovery() {
    newScene('updated-discovery', 'fortnite-discovery.jpg');
    tabletNav();
    spot('Play Battle Royale', 2.7, 68.3, 7.5, 6.3, () => tabletLobby());
    spot('Battle Royale details', 2.5, 41, 52, 24, modeMenu);
    spot('Go to lobby', 73.6, 89.5, 13.2, 8.5, () => tabletLobby());
    spot('Chat', 92, 89.5, 7, 8.5, goChat);
  }

  tabletLobby = function updatedTabletLobby() {
    newScene('lobby', 'fortnite-lobby.jpg');
    const film = movie('fortnite-lobby-loop.mp4', {loop: true, className: 'tablet-moving playing updated-lobby-film', poster: 'fortnite-lobby.jpg'});
    layer.prepend(film);
    film.play().catch(() => film.remove());
    tabletNav();
    spot('Chapter end event news', 1.9, 10.2, 15, 13, news);
    spot('Battle Royale', 2, 59.5, 15, 11.4, modeMenu);
    const modeButton = spot('Game mode', 2, 71.3, 14.8, 5.3, modeMenu);
    if (selectedMode !== 'Build, Solo') {modeButton.textContent = selectedMode;modeButton.classList.add('updated-mode-button');}
    const spriteButton = spot('Equip a Sprite', 2, 77, 14.8, 5.7, treasure);
    if (selectedSprite !== 11 && equippedSprite >= 0) {spriteButton.textContent = spriteNames[equippedSprite];spriteButton.classList.add('updated-mode-button');}
    spot('Play Battle Royale', 2, 83.5, 14.8, 6, () => hasPirateToken() && !claimed ? unlock() : discovery());
    [38.8, 60.9, 72].forEach(x => spot('Invite party member', x - 2.3, 43.9, 4.6, 7.3, modeMenu));
    spot('Level', 88.4, 81.7, 4.7, 7.5, passes);
    spot('Music', 93.7, 81.7, 4.8, 7.5, () => emote());
    spot('Voice chat', 72.1, 91.2, 4, 6.5, goChat);
    spot('Chat', 76.4, 91.2, 6.6, 6.5, goChat);
    const emoteButton = spot('Emote', 83.6, 91.2, 7.2, 6.5, emote);
    spot('Back', 91.6, 91.2, 6.8, 6.5, () => show('home'));
    spot('Discover', 46.5, 93, 7, 6.2, discovery);
    let dancing = false;
    function emote() {
      if (dancing) {tabletLobby();return;}
      dancing = true;
      film.pause();
      film.loop = false;
      film.src = mediaUrl('fortnite-emote.mp4');
      film.onended = () => {if (film.isConnected) tabletLobby();};
      emoteButton.setAttribute('aria-label', 'Stop emote');
      const stop = action('STOP EMOTE', () => tabletLobby(), 'updated-native-button updated-stop-emote');
      layer.append(stop);
      film.play().catch(() => {if (film.isConnected) tabletLobby();});
    }
  };

  function registerCatalog(catalog) {
    updatedCatalog = catalog;
    for (const category of catalog) {
      for (const item of category.items || []) {
        item.updated = true;
        item.art = item.art || 'updated-' + item.id;
        remoteMedia[artRoot + item.art + '.webp'] = mediaRoot + item.image;
      }
    }
    tabletCatalog.splice(0, tabletCatalog.length, ...catalog);
  }

  function categoryMenu(current) {
    const box = sheet('Shop categories');
    const list = make('div', 'updated-category-list');
    updatedCatalog.forEach((category, index) => {
      const button = action(category.name, () => tabletShop(index), 'soft-button');
      button.setAttribute('aria-pressed', String(index === current));
      list.append(button);
    });
    box.append(list);
  }

  tabletShop = function updatedTabletShop(index = selectedCatalogPage) {
    if (catalogFailed) {previousTabletShop(index);return;}
    if (!updatedCatalog.length) {
      newScene('feature', 'fortnite-shop-scott.jpg');
      tabletNav();
      const busy = make('p', 'updated-shop-loading', 'Loading shop…');
      layer.append(busy);
      catalogReady.then(() => {if (gameState === 'feature' && busy.isConnected) tabletShop(index);});
      return;
    }
    let current = Math.max(0, Math.min(index, updatedCatalog.length - 1));
    selectedCatalogPage = activeSection = current;
    newScene('feature', updatedCatalog[current].image);
    const viewport = make('div', 'tablet-shelves updated-shelves');
    const strip = make('div', 'tablet-strip');
    const pages = updatedCatalog.map((category, i) => {
      const page = make('section', 'tablet-shelf');
      page.ariaLabel = category.name;
      page.style.top = 100 * i + '%';
      page.style.backgroundImage = 'url("' + mediaUrl(category.image) + '")';
      for (const item of category.items || []) {
        const button = action('', () => {
          if (performance.now() < blockClick) return;
          returnFromDetail = () => tabletShop(current);
          detail(item);
        }, 'spot');
        button.ariaLabel = item.name;
        const [x, y, width, height] = item.hit;
        Object.assign(button.style, {left: x + '%', top: y + '%', width: width + '%', height: height + '%'});
        page.append(button);
      }
      strip.append(page);
      return page;
    });
    viewport.append(strip);
    layer.append(viewport);
    let blockClick = 0, start = null, drag = 0;
    function select(next, animate = true) {
      current = Math.max(0, Math.min(next, pages.length - 1));
      selectedCatalogPage = activeSection = current;
      strip.style.transition = animate ? 'transform .26s cubic-bezier(.2,.7,.3,1)' : 'none';
      strip.style.transform = 'translate3d(0,' + -100 * current + '%,0)';
      pages.forEach((page, i) => {page.inert = i !== current;page.setAttribute('aria-hidden', String(i !== current));});
      stage.style.backgroundImage = 'url("' + mediaUrl(updatedCatalog[current].image) + '")';
      layer.dataset.section = updatedCatalog[current].key;
      categoryButtons.forEach((button, i) => button.setAttribute('aria-current', String(i === current)));
      paintSceneEdges();
    }
    tabletNav();
    spot('Shop categories', 13.5, 9.4, 4.6, 7.2, () => categoryMenu(current));
    const categoryButtons = updatedCatalog.map((category, i) => {
      const button = spot('Jump to ' + category.name, 13.8, 17.7 + i * 5.2, 3.6, 5, () => select(i));
      button.classList.add('updated-category-dot');
      return button;
    });
    const gold = action('', plunder, 'tablet-plunder');
    gold.ariaLabel = 'Plunder the Shop';
    const badge = make('img');badge.alt = '';badge.src = tabletUrl('plunder.png');gold.append(badge);
    layer.append(gold);
    spot('About Shop', 75.5, 91, 11.4, 6.8, () => summaryCard('About Shop', 'Browse items', () => tabletShop(current)));
    spot('Support-a-creator', 53.2, 91, 21.5, 6.8, () => {
      const box = sheet('Support-a-creator');box.append(make('p', '', 'Support-a-creator: NONE'), action('Back to Shop', () => tabletShop(current), 'soft-button'));
    });
    spot('Voice chat', 87.3, 91, 4.2, 6.8, goChat);
    spot('Chat', 92, 91, 6.5, 6.8, goChat);
    const axis = event => app.classList.contains('portrait-game') ? -event.clientX : event.clientY;
    layer.ontouchstart = event => {if(event.touches.length === 1 && !layer.querySelector('.game-overlay')) {start = axis(event.touches[0]);drag = 0;}};
    layer.ontouchmove = event => {
      if (start === null) return;
      const delta = axis(event.touches[0]) - start;
      if (Math.abs(delta) < 7 && !drag) return;
      if (event.cancelable) event.preventDefault();
      drag = (current === 0 && delta > 0 || current === pages.length - 1 && delta < 0) ? delta * .18 : delta;
      strip.style.transition = 'none';
      strip.style.transform = 'translate3d(0,calc(' + -current * 100 + '% + ' + drag + 'px),0)';
    };
    layer.ontouchend = event => {
      if (start === null) return;
      if (Math.abs(drag) > 8) {
        if (event.cancelable) event.preventDefault();
        blockClick = performance.now() + 350;
        select(current + (Math.abs(drag) > Math.min(48, viewport.clientHeight * .1) ? (drag < 0 ? 1 : -1) : 0));
      }
      start = null;drag = 0;
    };
    layer.ontouchcancel = () => {start = null;drag = 0;select(current);};
    let lastWheel = 0;
    viewport.onwheel = event => {
      if (Math.abs(event.deltaY) < 10 || layer.querySelector('.game-overlay')) return;
      event.preventDefault();
      if (performance.now() - lastWheel < 330) return;
      lastWheel = performance.now();select(current + Math.sign(event.deltaY));
    };
    layer.onkeydown = event => {
      if (layer.querySelector('.game-overlay')) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {event.preventDefault();select(current + (event.key === 'ArrowDown' ? 1 : -1));}
    };
    select(current, false);
  };

  detail = function updatedDetail(item) {
    if (!item.updated) {previousDetail(item);return;}
    scene('detail');
    stage.classList.add('fortnite-updated');
    const top = make('div', 'updated-detail-top');
    top.append(action('←  BACK', () => returnFromDetail(), 'updated-native-button'), make('strong', '', 'ITEM SHOP'));
    const visual = make('div', 'updated-detail-visual');
    const artwork = make('img');artwork.src = mediaUrl(item.image);artwork.alt = item.name;visual.append(artwork);
    const info = make('div', 'updated-detail-info');
    info.append(make('small', '', item.category || 'ITEM SHOP'), make('h1', '', item.name));
    if (item.price) info.append(make('p', 'updated-item-price', item.price + ' V-Bucks'));
    const own = owned.has(item.art);
    const claim = action(own ? (wearing === item.art ? 'EQUIPPED' : 'EQUIP') : yearsUsed.size ? 'CLAIM ITEM' : 'PLUNDER THE SHOP', () => {
      if (own) {wearing = item.art;detail(item);return;}
      if (!yearsUsed.size) {
        const box = sheet('Pirate Shop Access');
        box.append(action(claimed ? 'Activate 20' + activeYear : 'View pirate token', () => {
          if (!claimed) {unlock();return;}
          yearsUsed.add(activeYear);detail(item);
        }, 'gold-button'));
        return;
      }
      owned.set(item.art, item);detail(item);bits(layer);
    }, 'gold-button');
    claim.disabled = own && wearing === item.art;
    info.append(claim, action('BACK TO SHOP', () => returnFromDetail(), 'soft-button'));
    layer.append(top, visual, info);
  };

  const catalogReady = fetch(mediaUrl('fortnite-catalog.json')).then(response => {
    if (!response.ok) throw new Error('Shop catalog unavailable');
    return response.json();
  }).then(data => registerCatalog(Array.isArray(data) ? data : data.categories)).catch(error => {
    console.warn('Updated shop catalog:', error.message);
    catalogFailed = true;
    updatedCatalog = [];
    tabletCatalog.splice(0, tabletCatalog.length, ...previousCatalog);
  });
  window.fortniteUpdateReady = catalogReady;
})();
