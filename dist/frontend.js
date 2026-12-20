/*!
 * LV 영수증 (new) — Lumiverse Spindle 확장
 * 단가 엔진(presets/calculator)은 Token Cost Receipt(원작: minikkeuen, Lumiverse 포트: mallang0723)
 * 에서 가져왔습니다. 라이선스: AGPL-3.0. 원작 저장소의 고지를 보존합니다.
 */

function createTokenCostReceiptPresetDefinitions(){
  // Standard text-token rates per 1M tokens, updated 2026-12-01 (see source notes and dated estimates).
  // Sources and unsupported charges: PRICING-SOURCES.md.
  const PRESET_GROUPS = [
    { label:'OpenAI', items:[
      {id:'gpt-6.2-astra',label:'GPT-6.2 Astra',input:8,read:.4,write:10,write12h:20,output:40,adjustment:'subtract-both',currency:'USD'},
      {id:'gpt-6.2-sol',label:'GPT-6.2 Sol',input:2,read:.1,write:2.5,write12h:5,output:10,adjustment:'subtract-both',currency:'USD'},
      {id:'gpt-6-astra',modelId:'gpt-6-astra',label:'GPT-6 Astra',input:10,read:1,write:12.5,write12h:25,output:50,adjustment:'subtract-both',currency:'USD'},
      {id:'gpt-6.1-terra',label:'GPT-6.1 Terra',input:1,read:.05,write:1.25,write12h:2.5,output:5,adjustment:'subtract-both',currency:'USD'},
      {id:'gpt-6.1-sol',label:'GPT-6.1 Sol',input:2,read:.1,write:2.5,write12h:5,output:10,adjustment:'subtract-both',currency:'USD'},
      {id:'gpt-6-sol',modelId:'gpt-6-sol',label:'GPT-6 Sol',input:2,read:.2,write:2.5,write12h:5,output:10,adjustment:'subtract-both',currency:'USD'},
      {id:'gpt-6-luna',label:'GPT-6 Luna',input:.1,read:.01,write:.125,write12h:0.25,output:.5,adjustment:'subtract-both',currency:'USD'},
      {id:'gpt-5.6-terra',label:'GPT-5.6 Terra',input:2,read:.2,write:2.5,write12h:5,output:12,adjustment:'subtract-both',currency:'USD'},
      // Announcement dates only; UTC date boundaries are estimates. No confirmed post-promotion rate yet.
      {id:'gpt-5.6-sol-original',modelIds:['gpt-5.6-sol','gpt-5.6'],label:'GPT-5.6 Sol (2026-08-21 이전)',input:5,read:.5,write:6.25,write12h:12.5,output:30,adjustment:'subtract-both',activeUntil:'2026-08-21',currency:'USD'},
      {id:'gpt-5.6-sol',modelIds:['gpt-5.6-sol','gpt-5.6'],label:'GPT-5.6 Sol (2026-08-21–11-30 프로모션)',input:4,read:.4,write:5,write12h:10,output:20,adjustment:'subtract-both',activeFrom:'2026-08-21',activeUntil:'2026-12-01',currency:'USD'},
      // 프로모션 종료(2026-12-01) 후 표준가: 입력 $5 / 출력 $30 (사용자 확인, 2026-12-17). 프로모션 이전 표준가와 동일.
      {id:'gpt-5.6-sol-standard',modelIds:['gpt-5.6-sol','gpt-5.6'],label:'GPT-5.6 Sol (2026-12-01부터)',input:5,read:.5,write:6.25,write12h:12.5,output:30,adjustment:'subtract-both',activeFrom:'2026-12-01',currency:'USD'},
      {id:'gpt-5.6-luna',label:'GPT-5.6 Luna',input:.2,read:.02,write:.25,write12h:0.5,output:1.2,adjustment:'subtract-both',currency:'USD'},
      {id:'gpt-5.5',label:'GPT-5.5',input:5,read:.5,write:0,output:30,adjustment:'subtract-read',currency:'USD'},
      {id:'gpt-5.4',label:'GPT-5.4',input:2.5,read:.25,write:0,output:15,adjustment:'subtract-read',currency:'USD'},
      {id:'gpt-5.4-mini',label:'GPT-5.4 mini',input:.75,read:.075,write:0,output:4.5,adjustment:'subtract-read',currency:'USD'},
      {id:'gpt-5.4-nano',label:'GPT-5.4 nano',input:.2,read:.02,write:0,output:1.25,adjustment:'subtract-read',currency:'USD'},
    ]},
    { label:'Anthropic', items:[
      {id:'claude-fable-5-2',modelIds:['claude-fable-5-2','claude-mythos-5-2'],label:'Claude Fable / Mythos 5.2',input:8,read:.2,write:10,write1h:16,output:40,adjustment:'none',currency:'USD'},
      {id:'claude-fable-5-1',modelIds:['claude-fable-5-1','claude-mythos-5-1'],label:'Claude Fable / Mythos 5.1',input:10,read:.25,write:12.5,write1h:20,output:50,adjustment:'none',currency:'USD'},
      {id:'claude-fable-5',modelIds:['claude-fable-5','claude-mythos-5'],label:'Claude Fable / Mythos 5',input:10,read:1,write:12.5,write1h:20,output:50,adjustment:'none',currency:'USD'},
      {id:'claude-opus-5-5',modelId:'claude-opus-5-5',label:'Claude Opus 5.5',input:4,read:.2,write:5,write1h:8,output:20,adjustment:'none',currency:'USD'},
      {id:'claude-opus-5',modelIds:['claude-opus-5','claude-opus-4-8','claude-opus-4-7','claude-opus-4-6','claude-opus-4-5'],label:'Claude Opus 5 / 4.5–4.8',input:5,read:.5,write:6.25,write1h:10,output:25,adjustment:'none',currency:'USD'},
      {id:'claude-sonnet-5',label:'Claude Sonnet 5',input:2,read:.2,write:2.5,write1h:4,output:10,adjustment:'none',currency:'USD'},
      {id:'claude-sonnet-5-5-original',modelIds:['claude-sonnet-5-5'],label:'Claude Sonnet 5.5 (2026-10-07 이전)',input:2,read:.2,write:2.5,write1h:4,output:10,adjustment:'none',activeUntil:'2026-10-07',currency:'USD'},
      {id:'claude-sonnet-5-5',label:'Claude Sonnet 5.5 (2026-10-07부터)',input:2,read:.1,write:2.5,write1h:4,output:10,adjustment:'none',activeFrom:'2026-10-07',currency:'USD'},
      {id:'claude-sonnet-4-6',modelIds:['claude-sonnet-4-6','claude-sonnet-4-5'],label:'Claude Sonnet 4.5 / 4.6',input:3,read:.3,write:3.75,write1h:6,output:15,adjustment:'none',currency:'USD'},
      {id:'claude-haiku-5-5',label:'Claude Haiku 5.5',input:.1,read:.01,write:.125,write1h:.2,output:.5,adjustment:'none',currency:'USD'},
      {id:'claude-haiku-4-5',label:'Claude Haiku 4.5',input:1,read:.1,write:1.25,write1h:2,output:5,adjustment:'none',currency:'USD'},
    ]},
    // Official calendar dates; date-only values use JavaScript's existing UTC parsing.
    { label:'Google Gemini', items:[
      // Gemini 4 Argon introductory rate through 2026-11-30, standard rate from 2026-12-01 (output includes thinking).
      {id:'gemini-4-carbon-argon',modelIds:['gemini-4-carbon','gemini-4-argon'],label:'Gemini 4 Carbon / Argon (2026-11-30까지)',input:2,read:.1,write:0,output:10,adjustment:'subtract-read',activeUntil:'2026-12-01',currency:'USD'},
      {id:'gemini-4-carbon-argon-standard',modelIds:['gemini-4-carbon','gemini-4-argon'],label:'Gemini 4 Carbon / Argon (2026-12-01부터)',input:4,read:.2,write:0,output:20,adjustment:'subtract-read',activeFrom:'2026-12-01',currency:'USD'},
      {id:'gemini-4-neon',label:'Gemini 4 Neon',input:3,read:.15,write:0,output:15,adjustment:'subtract-read',currency:'USD'},
      {id:'gemini-4-hydrogen',label:'Gemini 4 Hydrogen',input:1.5,read:.075,write:0,output:7.5,adjustment:'subtract-read',currency:'USD'},
      {id:'gemini-helium',modelIds:['gemini-helium','google/gemini-helium'],label:'Gemini Helium',input:1.5,read:.075,write:0,output:7.5,adjustment:'subtract-read',currency:'USD'},
      {id:'gemini-3.8-flash',modelIds:['gemini-3.8-flash','gemini-3.7-flash','gemini-3.6-flash'],label:'Gemini 3.6 / 3.7 / 3.8 Flash (2026-12-31까지)',input:.75,read:.075,write:0,output:3.75,adjustment:'subtract-read',activeUntil:'2027-01-01',currency:'USD'},
      {id:'gemini-3.8-flash-standard',modelIds:['gemini-3.8-flash','gemini-3.7-flash','gemini-3.6-flash'],label:'Gemini 3.6 / 3.7 / 3.8 Flash (2027-01-01부터)',input:1.5,read:.15,write:0,output:7.5,adjustment:'subtract-read',activeFrom:'2027-01-01',currency:'USD'},
      {id:'gemini-3.5-flash',label:'Gemini 3.5 Flash',input:1.5,read:.15,write:0,output:9,adjustment:'subtract-read',currency:'USD'},
      {id:'gemini-3.1-pro-preview',label:'Gemini 3.1 Pro Preview',input:2,read:.2,write:0,output:12,adjustment:'subtract-read',currency:'USD'},
      {id:'gemini-3.5-flash-lite',label:'Gemini 3.5 Flash-Lite',input:.3,read:.03,write:0,output:2.5,adjustment:'subtract-read',currency:'USD'},
      {id:'gemini-3.1-flash-lite',label:'Gemini 3.1 Flash-Lite',input:.25,read:.025,write:0,output:1.5,adjustment:'subtract-read',currency:'USD'},
    ]},
    { label:'DeepSeek', items:[
      {id:'deepseek-v4.1-flash',modelIds:['deepseek-v4.1-flash','deepseek-v4-1-flash','deepseek-flash','deepseek-v4-flash','deepseek-v4-flash-vision-exp'],label:'DeepSeek 4.1 Flash',input:.15,read:.003,write:0,output:.6,adjustment:'subtract-read',dynamicPricing:'deepseek-v4.1',currency:'USD'},
      {id:'deepseek-v4-pro',label:'DeepSeek V4 Pro',input:.66,read:.022,write:0,output:1.98,adjustment:'subtract-read',dynamicPricing:'deepseek-v4',currency:'USD'},
    ]},
    { label:'GLM', items:[
      {id:'glm-5.3',modelIds:['glm-5.3','glm-5.2','glm-5.1'],label:'GLM-5.1 / 5.2 / 5.3',input:1.4,read:.26,write:0,output:4.4,adjustment:'subtract-read',currency:'USD'},
      {id:'glm-5.3-flash',label:'GLM-5.3 Flash',input:.15,read:.03,write:0,output:.5,adjustment:'subtract-read',currency:'USD'},
      {id:'glm-5.3-flashx',label:'GLM-5.3 FlashX',input:.37,read:.075,write:0,output:1.25,adjustment:'subtract-read',currency:'USD'},
      {id:'glm-5',label:'GLM-5',input:1,read:.2,write:0,output:3.2,adjustment:'subtract-read',currency:'USD'},
    ]},
    { label:'Kimi', items:[
      {id:'kimi-k3.1-pro',label:'Kimi K3.1 Pro',input:2,read:.2,write:2,write1h:4,output:10,adjustment:'subtract-both',currency:'USD'},
      {id:'kimi-k3.1-pro-highspeed',label:'Kimi K3.1 Pro Highspeed',input:4,read:.2,write:4,write1h:8,output:20,adjustment:'subtract-both',currency:'USD'},
      {id:'kimi-k2.7-code',label:'Kimi K2.7 Code',input:.95,read:.19,write:0,output:4,adjustment:'subtract-read',currency:'USD'},
      {id:'kimi-k2.7-code-highspeed',label:'Kimi K2.7 Code Highspeed',input:1.9,read:.38,write:0,output:8,adjustment:'subtract-read',currency:'USD'},
      {id:'kimi-k3',label:'Kimi K3',input:3,read:.3,write:3,write1h:6,output:15,adjustment:'subtract-both',currency:'USD'},
      {id:'kimi-k2.6',label:'Kimi K2.6',input:.95,read:.16,write:0,output:4,adjustment:'subtract-read',currency:'USD'},
    ]},
    { label:'Amazon', items:[
      // Amazon Ergo (amazon/ergo-1.0) — OpenRouter 게시 요금(헤더/Floor=Chutes, 25% 할인 반영), 2026-12-17 기준. 입력/출력/캐시읽기 1M당 USD.
      {id:'amazon-ergo-1.0',modelIds:['amazon/ergo-1.0','ergo-1.0','ergo'],label:'Amazon Ergo',input:.6375,read:.02136,write:0,output:1.988,adjustment:'subtract-read',currency:'USD'},
    ]},
  ];
  const PRESETS = PRESET_GROUPS.flatMap(group=>group.items);
  const DEEPSEEK_V4_RATES = {
    'deepseek-v4.1-flash': {offPeak:{input:.15,read:.003,write:0,output:.6},peak:{input:.30,read:.006,write:0,output:1.2}},
    'deepseek-v4-flash': {offPeak:{input:.22,read:.007,write:0,output:.66},peak:{input:.44,read:.014,write:0,output:1.32}},
    'deepseek-v4-pro': {offPeak:{input:.66,read:.022,write:0,output:1.98},peak:{input:1.32,read:.044,write:0,output:3.96}},
  };
  const DEEPSEEK_V4_LEGACY_RATES = {
    'deepseek-v4-flash': {input:.14,read:.0028,write:0,output:.28},
    'deepseek-v4-pro': {input:.435,read:.003625,write:0,output:.87},
  };
  // New V4 peak/off-peak pricing began at 2026-08-17 00:00 Beijing time.
  const DEEPSEEK_V4_TIER_START = Date.parse('2026-08-16T16:00:00Z');
  // Weekend-wide off-peak billing began at 2026-08-23 00:00 Beijing time.
  const DEEPSEEK_WEEKEND_RULE_START = Date.parse('2026-08-22T16:00:00Z');
  // Retired V4 Flash aliases switched to V4.1 Flash rates at this official instant.
  const DEEPSEEK_V41_FLASH_START = Date.parse('2026-09-10T04:00:00Z');
  return { PRESET_GROUPS, PRESETS, DEEPSEEK_V4_RATES, DEEPSEEK_V4_LEGACY_RATES, DEEPSEEK_V4_TIER_START, DEEPSEEK_WEEKEND_RULE_START, DEEPSEEK_V41_FLASH_START };
}
// Token Cost Receipt's standalone estimate functions. No DOM, storage, network or Engine/Shell dependency.
function createTokenCostReceiptCalculator(defs){
  const { PRESETS, DEEPSEEK_V4_RATES, DEEPSEEK_V4_LEGACY_RATES, DEEPSEEK_V4_TIER_START, DEEPSEEK_WEEKEND_RULE_START, DEEPSEEK_V41_FLASH_START }=defs;
  const num=v=>Number.isFinite(Number(v))?Number(v):0;
  function inferProvider(model){
    const value=String(model||'').toLowerCase();
    if(value.startsWith('claude-')||value.startsWith('anthropic/')) return 'anthropic';
    if(value.startsWith('gemini-')||value.startsWith('google/')) return 'google';
    if(value.startsWith('deepseek-')||value.startsWith('deepseek/')) return 'deepseek';
    if(value.startsWith('glm-')||value.startsWith('zhipu/')) return 'zhipu';
    if(value.startsWith('kimi-')||value.startsWith('moonshot/')) return 'moonshot';
    if(/^(?:gpt-|o\d|chatgpt-)/.test(value)||value.startsWith('openai/')) return 'openai';
    return 'unknown';
  }
  const hasReasoningCount=g=>typeof g?.tokensReasoning==='number'&&Number.isFinite(g.tokensReasoning)&&g.tokensReasoning>=0;
  const geminiModel=model=>canonicalModel(model);
  const validCount=v=>Number.isSafeInteger(v)&&v>=0;
  function normalizeUsage(g){
    if(!g||typeof g.model!=='string'||!g.model.trim()||!validCount(g.tokensPrompt)||!validCount(g.tokensCompletion)) return null;
    if([g.tokensCachedPrompt,g.tokensCacheWritePrompt].some(v=>v!=null&&!validCount(v))) return null;
    const generationProvider=typeof g.provider==='string'&&g.provider?g.provider:'unknown';
    return {...g,provider:generationProvider,generationProvider,
      geminiDirectApi:generationProvider==='google'&&geminiModel(g.model).startsWith('gemini-'),
      tokensCachedPrompt:validCount(g.tokensCachedPrompt)?g.tokensCachedPrompt:0,
      tokensCacheWritePrompt:validCount(g.tokensCacheWritePrompt)?g.tokensCacheWritePrompt:0};
  }
  function canonicalModel(model){
    return String(model||'').trim().toLowerCase().replace(/^~?(?:openai|anthropic|google|deepseek|z-ai|zhipu|moonshot)\//,'').replace(/^models\/(?=gemini-)/,'');
  }
  // Normalize known processing aliases for the official model's reference price only.
  function pricingModel(model){return canonicalModel(model).replace(/-(?:flex|batch|fast|priority|deferred(?:-\d+s)?)(?=$)/i,'');}
  function directProvider(g){
    if(g.providerInferred) return false;
    const expected=inferProvider(canonicalModel(g.model));
    const actual=g.generationProvider||g.provider;
    return expected!=='unknown'&&(actual===expected||(expected==='zhipu'&&actual==='zai'));
  }
  function standardTier(g){
    return (!g.serviceTier||['auto','default','standard'].includes(g.serviceTier))&&
      !/(?:^|[-_/])(?:flex|deferred|batch|fast|priority)(?:[-_/]|$)/i.test(g.model||'');
  }
  // A dated preset is a model family, not a fixed price snapshot.
  function presetMatchesModel(p,g){
    if(!p) return false;
    const at=p.activeFrom?Date.parse(p.activeFrom):p.activeUntil?Date.parse(p.activeUntil)-1:Date.now();
    return currentPreset({...g,messageTimestamp:at})?.id===p.id;
  }
  function presetCacheTtl(p,ttl){
    return p.write12h!=null?(ttl==='12h'?'12h':'30m'):p.write1h!=null?(ttl==='1h'?'1h':'5m'):ttl;
  }
  function presetWrite(p,ttl){
    return ttl==='12h'&&p.write12h!=null?p.write12h:ttl==='1h'&&p.write1h!=null?p.write1h:p.write;
  }
  function matchesPresetSnapshot(rate,p,at){
    if(!rate||!p) return false;
    const effective=effectivePreset(p,at);
    const ttl=presetCacheTtl(effective,rate.cacheTtl);
    return ['input','read','write','output'].every(k=>typeof rate[k]==='number'&&Number.isFinite(rate[k])&&rate[k]===(k==='write'?presetWrite(effective,ttl):effective[k]))&&
      typeof rate.currency==='string'&&rate.currency.toUpperCase()===String(effective.currency||'USD').toUpperCase()&&rate.adjustment===effective.adjustment;
  }
  function followsPreset(rate,g){
    if(rate.pricingMode==='fixed') return false;
    if(rate.pricingMode==='preset') return true;
    // Old profiles lack provenance. Interpret only complete exact dated-preset snapshots as automatic.
    return PRESETS.some(p=>(p.activeFrom||p.activeUntil)&&presetMatchesModel(p,g)&&matchesPresetSnapshot(rate,p));
  }
  function automaticProfile(cfg,g,key,ttl,profileConflict=false){
    const preset=currentPreset(g);
    if(preset){
      const at=g.messageTimestamp??Date.now();
      const dynamic=preset.dynamicPricing?deepSeekPricingAt(pricingModel(g.model),at):null;
      const p=dynamic?{...preset,...dynamic}:preset;
      const cacheTtl=presetCacheTtl(p,ttl);
      return {...cfg,...p,key,cacheTtl,write:presetWrite(p,cacheTtl),
        priceSource:'preset',referencePricing:!directProvider(g)||!standardTier(g),profileConflict};
    }
    return {...cfg,key,input:0,read:0,write:0,output:0,priceSource:'none',profileConflict};
  }
  function resolveProfile(cfg,g){
    const key=`${g.provider||''}::${g.model||''}`;
    const profiles=cfg.profiles||{};
    const saved=Object.prototype.hasOwnProperty.call(profiles,key)?profiles[key]:null;
    const useSaved=(rate,priceSource,profileKey)=>followsPreset(rate,g)
      ?automaticProfile(cfg,g,key,rate.cacheTtl??cfg.cacheTtl)
      :{...cfg,...rate,key,priceSource,...(profileKey?{profileKey}:{})};
    if(saved&&typeof saved==='object') return useSaved(saved,'saved');
    const model=canonicalModel(g.model);
    const matches=Object.entries(profiles).flatMap(([profileKey,rate])=>{
      const split=profileKey.indexOf('::');
      if(!model||split<0||!rate||typeof rate!=='object'||canonicalModel(profileKey.slice(split+2))!==model) return [];
      return [{profileKey,provider:profileKey.slice(0,split),raw:profileKey.slice(split+2),rate}];
    });
    const signature=({rate})=>JSON.stringify([followsPreset(rate,g)?'preset':'fixed',...['input','read','write','output'].map(k=>num(rate[k]??cfg[k]))].concat(
      String(rate.currency??cfg.currency??'USD').toUpperCase(),rate.adjustment??cfg.adjustment??'none',rate.cacheTtl??cfg.cacheTtl??'5m'));
    const unique=entries=>entries.length&&entries.every(entry=>signature(entry)===signature(entries[0]))?entries[0]:null;
    const use=(entry,priceSource)=>useSaved(entry.rate,priceSource,entry.profileKey);
    const same=matches.filter(entry=>entry.provider===(g.provider||''));
    let profileConflict=false;
    if(same.length){
      const entry=unique(same);
      if(entry) return use(entry,'saved');
      profileConflict=true;
    }else{
      // Before v3.2.0 RP stored the provider inferred from the model name.
      const unknown=g.providerInferred||!g.provider||g.provider==='unknown';
      const legacy=matches.filter(entry=>unknown||entry.provider==='unknown'||entry.provider===''||
        entry.provider===inferProvider(entry.raw)||entry.provider===inferProvider(model));
      if(legacy.length){
        // Do not silently pick between conflicting legacy rates.
        const entry=unique(matches)&&unique(legacy);
        if(entry) return use(entry,'saved-legacy');
        profileConflict=true;
      }
    }
    if(!profileConflict&&[cfg.input,cfg.read,cfg.write,cfg.output].some(v=>num(v)>0)) return {...cfg,key,priceSource:'legacy'};
    // The model's official Standard rate is the default regardless of route or requested tier.
    return automaticProfile(cfg,g,key,cfg.cacheTtl,profileConflict);
  }
  function deepSeekModelId(value){
    const model=pricingModel(value);
    if(/^deepseek-flash(?:-|$)/.test(model)) return 'deepseek-v4.1-flash';
    if(/^deepseek-v4[.-]1-flash(?:-|$)/.test(model)||/^deepseek-v4\.1-flash(?:-|$)/.test(model)) return 'deepseek-v4.1-flash';
    if(/^deepseek-v4-flash(?:-|$)/.test(model)) return 'deepseek-v4-flash';
    if(/^deepseek-v4-pro(?:-|$)/.test(model)) return 'deepseek-v4-pro';
    return null;
  }
  function isDeepSeekWeekendBeijing(timestamp){
    const beijing=new Date(Number(timestamp)+8*60*60*1000);
    const day=beijing.getUTCDay();
    return day===0||day===6;
  }
  // 2027 State Council holiday schedule; no inferred future dates or retroactive start date.
  function isDeepSeekHolidayBeijing(timestamp){
    const date=new Date(timestamp+8*60*60*1000).toISOString().slice(0,10);
    return [['2027-01-01','2027-01-03'],['2027-02-05','2027-02-13'],['2027-04-03','2027-04-05'],['2027-05-01','2027-05-05'],['2027-06-09','2027-06-09'],['2027-09-15','2027-09-15'],['2027-10-01','2027-10-07']].some(([start,end])=>date>=start&&date<=end);
  }
  function deepSeekPricingAt(modelOrId,now=Date.now()){
    let id=DEEPSEEK_V4_RATES[modelOrId]?modelOrId:deepSeekModelId(modelOrId);
    if(!id) return null;
    const timestamp=Number(now);
    if(!Number.isFinite(timestamp)) return null;
    if(id==='deepseek-v4-flash'&&timestamp>=DEEPSEEK_V41_FLASH_START) id='deepseek-v4.1-flash';
    if(id!=='deepseek-v4.1-flash'&&timestamp<DEEPSEEK_V4_TIER_START){
      return {id,period:'legacy',historical:true,weekend:false,...DEEPSEEK_V4_LEGACY_RATES[id]};
    }
    if(isDeepSeekHolidayBeijing(timestamp)){
      return {id,period:'off-peak',historical:false,weekend:isDeepSeekWeekendBeijing(timestamp),holiday:true,...DEEPSEEK_V4_RATES[id].offPeak};
    }
    if(timestamp>=DEEPSEEK_WEEKEND_RULE_START&&isDeepSeekWeekendBeijing(timestamp)){
      return {id,period:'off-peak',historical:false,weekend:true,...DEEPSEEK_V4_RATES[id].offPeak};
    }
    const hour=new Date(timestamp).getUTCHours();
    const peak=(hour>=1&&hour<4)||(hour>=6&&hour<10);
    return {id,period:peak?'peak':'off-peak',historical:false,weekend:false,...DEEPSEEK_V4_RATES[id][peak?'peak':'offPeak']};
  }
  function deepSeekPricingForUsage(g){
    const id=deepSeekModelId(g.model);
    if(!id) return null;
    if(g.messageTimestamp!=null&&Number.isFinite(Number(g.messageTimestamp))) return deepSeekPricingAt(id,Number(g.messageTimestamp));
    return null;
  }
  function effectivePreset(p,now=Date.now()){
    if(!p?.dynamicPricing) return p;
    const dynamic=deepSeekPricingAt(p.id,now);
    return dynamic?{...p,...dynamic}:p;
  }
  function presetIsActive(p,now=Date.now()){
    return (!p.activeFrom||now>=Date.parse(p.activeFrom))&&(!p.activeUntil||now<Date.parse(p.activeUntil));
  }
  function currentPreset(g){
    const model=pricingModel(g.model);
    const at=g.messageTimestamp!=null&&Number.isFinite(Number(g.messageTimestamp))?Number(g.messageTimestamp):Date.now();
    const candidates=PRESETS.flatMap(p=>(p.modelIds||[p.modelId||p.id]).map(modelId=>({p,modelId})));
    const exact=candidates.find(({p,modelId})=>model.replace(/\./g,'-')===modelId.replace(/\./g,'-')&&presetIsActive(p,at));
    if(exact) return exact.p;
    // This newly listed model must not fall through to the pre-existing GPT-6 Astra fallback.
    // Match named model families and dated aliases before broad legacy fallbacks.
    if(/^gpt-5\.6(?:-sol(?:-|$)|-\d|$)/.test(model)) return PRESETS.find(p=>p.modelIds?.includes('gpt-5.6-sol')&&presetIsActive(p,at))||null;
    if(/^gpt-6-sol(?:-|$)/.test(model)) return PRESETS.find(p=>p.id==='gpt-6-sol')||null;
    if(/^gpt-6-luna(?:-|$)/.test(model)) return PRESETS.find(p=>p.id==='gpt-6-luna')||null;
    if(/^gpt-6(?:\.0)?(?:-astra)?(?:-|$)/.test(model)) return PRESETS.find(p=>p.id==='gpt-6-astra')||null;
    if(/^claude-sonnet-5-5(?:-|$)/.test(model)) return PRESETS.find(p=>(p.modelIds||[p.id]).includes('claude-sonnet-5-5')&&presetIsActive(p,at))||null;
    if(/^gemini-3\.1-pro(?:-|$)/.test(model)) return PRESETS.find(p=>p.id==='gemini-3.1-pro-preview')||null;
    return candidates.sort((a,b)=>b.modelId.length-a.modelId.length).find(({p,modelId})=>{
      if(!presetIsActive(p,at)||!model.startsWith(`${modelId}-`)) return false;
      if(p.id==='gpt-5.4'&&/^gpt-5\.4-(?:mini|nano|pro)(?:-|$)/.test(model)) return false;
      if(p.id==='gpt-5.5'&&/^gpt-5\.5-pro(?:-|$)/.test(model)) return false;
      return true;
    })?.p||null;
  }
  function tierFor(g,raw){
    const provider=String(g.provider||'').toLowerCase(), model=canonicalModel(g.model);
    if(g.providerInferred||!standardTier(g)||Number(g.requestCount)>1) return null;
    if(typeof g.tokensLastRequestInput==='number'&&Number.isFinite(g.tokensLastRequestInput)&&g.tokensLastRequestInput>=0) raw=g.tokensLastRequestInput;
    else if(provider==='anthropic') raw+=num(g.tokensCachedPrompt)+num(g.tokensCacheWritePrompt);
    if(provider==='google'&&/^gemini-3\.1-pro(?:-preview)?(?:-|$)/.test(model)&&raw>200000){
      return {threshold:200000,input:2,read:2,write:1,output:1.5};
    }
    const gpt6=/^(?:gpt-6(?:\.0)?(?:-(?:astra|sol|luna))?|gpt-6\.1-(?:sol|terra)|gpt-6\.2-(?:astra|sol))(?:-|$)/.test(model);
    if(provider==='openai'&&gpt6&&raw>272000){
      return {threshold:272000,input:2,read:2,write:2,output:1.5};
    }
    if(provider==='anthropic'&&/^claude-haiku-5-5(?:-|$)/.test(model)&&raw>100000){
      return {threshold:100000,input:5,read:5,write:5,output:5};
    }
    const gpt54=/^gpt-5\.4(?:-\d|$)/.test(model);
    const gpt55=/^gpt-5\.5(?:-\d|$)/.test(model);
    const gpt56=/^gpt-5\.6(?:$|-\d|-(?:sol(?:-pro)?|terra|luna)(?:-|$))/.test(model);
    if(provider==='openai'&&(gpt54||gpt55||gpt56)&&raw>272000){
      return {threshold:272000,input:2,read:2,write:gpt56?2:1,output:1.5};
    }
    return null;
  }
  function compute(g,p){
    const raw=num(g.tokensPrompt), read=num(g.tokensCachedPrompt), write=num(g.tokensCacheWritePrompt);
    const out=num(g.tokensCompletion)+(g.geminiDirectApi===true&&hasReasoningCount(g)?g.tokensReasoning:0);
    const auto=p.priceSource==='preset';
    const deepSeekPricing=p.dynamicPricing&&(auto||(!p.priceSource&&directProvider(g)&&standardTier(g)))?deepSeekPricingForUsage(g):null;
    const effective=deepSeekPricing?{...p,...deepSeekPricing,adjustment:'subtract-read'}:p;
    let ordinary=raw;
    if(effective.adjustment==='subtract-read') ordinary=Math.max(0,raw-read);
    if(effective.adjustment==='subtract-both') ordinary=Math.max(0,raw-read-write);
    const tierUsage=auto?{...g,model:pricingModel(g.model),provider:inferProvider(pricingModel(g.model)),providerInferred:false,serviceTier:null}:g;
    const tier=tierFor(tierUsage,raw), factor=tier||{input:1,read:1,write:1,output:1};
    const rates={input:num(effective.input)*factor.input,read:num(effective.read)*factor.read,write:num(effective.write)*factor.write,output:num(effective.output)*factor.output};
    const parts={input:ordinary*rates.input/1e6,read:read*rates.read/1e6,write:write*rates.write/1e6,output:out*rates.output/1e6};
    return {raw,ordinary,read,write,out,rates,tier,deepSeekPricing,parts,total:Object.values(parts).reduce((a,b)=>a+b,0)};
  }
  return { normalizeUsage,canonicalModel,directProvider,standardTier,resolveProfile,presetMatchesModel,matchesPresetSnapshot,deepSeekModelId,deepSeekPricingAt,deepSeekPricingForUsage,effectivePreset,presetIsActive,currentPreset,tierFor,compute };
}
const record = value => {
  if (typeof value === 'string') { try { value = JSON.parse(value); } catch { return {}; } }
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
};
const count = value => typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : undefined;
const first = (...values) => values.map(count).find(value => value !== undefined);

// Match 1.2.5 Vertex protocol routing without consulting the current connection.
function vertexRoute(input) {
  let model = String(input || '').trim().replace(/^\/+|\/+$/g, '');
  let publisher;
  const resource = model.match(/(?:^|\/)publishers\/([^/]+)\/models\/(.+)$/i);
  if (resource) { publisher = resource[1].toLowerCase(); model = resource[2]; }
  else {
    model = model.replace(/^models\//i, '');
    if (model.includes('/')) { const at = model.indexOf('/'); publisher = model.slice(0, at).toLowerCase(); model = model.slice(at + 1); }
  }
  if (!publisher) {
    if (/^claude(?:-|$)/i.test(model)) publisher = 'anthropic';
    else if (/^(?:mistral|codestral|jamba|grok|llama|deepseek|qwen|kimi|minimax|glm|gpt-oss)(?:-|$)/i.test(model)) publisher = 'partner';
    else if (/^gemma.*-maas(?:$|[-.:@])/i.test(model)) publisher = 'google';
  }
  const protocol = publisher === 'anthropic' ? 'anthropic'
    : !publisher || (publisher === 'google' && !/-maas(?:$|[-.:@])/i.test(model)) ? 'gemini' : 'openai';
  return { protocol, model };
}

function activeExtra(message) {
  const extra = record(message?.extra);
  const swipe = Number.isInteger(message?.swipe_id) && message.swipe_id >= 0 ? message.swipe_id : 0;
  const field = name => Array.isArray(extra[`${name}BySwipe`])
    ? record(extra[`${name}BySwipe`][swipe]) : record(extra[name]);
  return { usage: field('usage'), metrics: field('generationMetrics'), swipe };
}

function mapUsage(message) {
  const { usage: u, metrics, swipe } = activeExtra(message);
  const raw = record(u.provider_raw);
  const transport = String(metrics.provider || '').toLowerCase();
  const originalModel = String(metrics.model || '');
  if (!originalModel || count(u.prompt_tokens) === undefined || count(u.completion_tokens) === undefined) return null;
  const vertex = transport === 'google_vertex' ? vertexRoute(originalModel) : null;
  const native = transport === 'google' || vertex?.protocol === 'gemini';
  const anthropic = transport === 'anthropic' || vertex?.protocol === 'anthropic';
  const read = native ? 0 : first(raw.prompt_tokens_details?.cached_tokens, raw.input_tokens_details?.cached_tokens,
    raw.cache_read_input_tokens, raw.prompt_cache_hit_tokens, raw.cachedContentTokenCount) ?? 0;
  const write = native ? 0 : first(raw.cache_creation_input_tokens, raw.cache_write_tokens,
    raw.prompt_tokens_details?.cache_write_tokens, raw.input_tokens_details?.cache_write_tokens) ?? 0;
  // Anthropic's normalized prompt includes cache; Marinara's input excludes it.
  const prompt = anthropic ? first(raw.input_tokens) ?? Math.max(0, u.prompt_tokens - read - write) : u.prompt_tokens;
  const reasoning = native ? Math.max(0, (count(u.total_tokens) ?? (u.prompt_tokens + u.completion_tokens)) - u.prompt_tokens - u.completion_tokens)
    : first(raw.completion_tokens_details?.reasoning_tokens, raw.output_tokens_details?.reasoning_tokens, raw.reasoning_tokens);
  const notes = [];
  if (native) {
    notes.push('Gemini 직접 연결: 캐시 토큰 미확인 · 캐시 읽기 차감 없이 계산');
    if (reasoning > 0) notes.push(`추론 ${reasoning.toLocaleString('ko-KR')} tok 추정 (전체 − 입력 − 출력)`);
    else notes.push('추론 토큰: 양의 차이를 확인하지 못해 추가 합산하지 않음');
  }
  if (vertex) notes.push(`Vertex ${vertex.protocol} 연결 · 원본 모델 ${originalModel}`);
  return {
    provider: native ? 'google' : anthropic ? 'anthropic' : transport || 'unknown',
    model: vertex ? vertex.model : originalModel,
    tokensPrompt: prompt, tokensCompletion: u.completion_tokens,
    tokensCachedPrompt: read, tokensCacheWritePrompt: write,
    ...(reasoning !== undefined ? { tokensReasoning: reasoning } : {}),
    ...(count(metrics.tokensLastRequestInput) !== undefined ? { tokensLastRequestInput: metrics.tokensLastRequestInput } : {}),
    ...(count(metrics.requestCount) !== undefined ? { requestCount: metrics.requestCount } : {}),
    ...(typeof metrics.serviceTier === 'string' ? { serviceTier: metrics.serviceTier } : {}),
    geminiDirectApi: native, transportProvider: transport, notes, swipe,
  };
}

function createdAt(message) {
  const swipe = Number.isInteger(message?.swipe_id) ? message.swipe_id : 0;
  const date = message?.swipe_dates?.[swipe] ?? message?.send_date ?? message?.created_at;
  if (typeof date !== 'number' || !Number.isFinite(date) || date <= 0) return null;
  return new Date(date < 1e12 ? date * 1000 : date).toISOString();
}

function revision(message) {
  return JSON.stringify([message?.id, message?.swipe_id, activeExtra(message), createdAt(message)]);
}

/* =========================================================================
 * LV 영수증 (new) — glue
 * Reuses the proven standalone pricing engine (presets + calculator) and the
 * usage mapper above. No backend RPC: settings/FX cached in localStorage.
 * Scanner-safe: no randomUUID, no dynamic code, no native network primitive.
 * ========================================================================= */

const DEFS = createTokenCostReceiptPresetDefinitions();
const CALC = createTokenCostReceiptCalculator(DEFS);

const netFetch = (typeof window !== 'undefined' && window.fetch) ? window.fetch.bind(window) : null;

const LS_FLEX = 'lvr2:flexPct';
const LS_FX = 'lvr2:fx';

function readFlexPct() {
  try { const s = localStorage.getItem(LS_FLEX); if (s == null || s === '') return 50; const v = Number(s); return Number.isFinite(v) && v >= 0 && v <= 100 ? v : 50; }
  catch { return 50; }
}
function writeFlexPct(v) { try { localStorage.setItem(LS_FLEX, String(v)); } catch {} }

// Manual per-model flex override. OpenRouter does not reliably tag a flex run in
// the usage metadata (no :flex model suffix, serviceTier often empty/"standard"),
// so auto-detection can miss it. This lets the user force flex for a given model.
const LS_FLEXMODELS = 'lvr2:flexmodels';
function flexModels() { try { const o = JSON.parse(localStorage.getItem(LS_FLEXMODELS) || '{}'); return o && typeof o === 'object' ? o : {}; } catch { return {}; } }
function isManualFlex(model) { return !!flexModels()[String(model || '')]; }
function setManualFlex(model, on) { try { const o = flexModels(); if (on) o[String(model)] = true; else delete o[String(model)]; localStorage.setItem(LS_FLEXMODELS, JSON.stringify(o)); } catch {} }

async function fxRate() {
  try { const c = JSON.parse(localStorage.getItem(LS_FX) || 'null'); if (c && c.rate > 0 && Date.now() - c.at < 12 * 3600 * 1000) return c.rate; } catch {}
  if (netFetch) {
    try {
      const r = await netFetch('https://api.frankfurter.dev/v1/latest?from=USD&to=KRW', { credentials: 'omit', cache: 'no-store' });
      if (r && r.ok) { const j = await r.json(); const rate = j && j.rates && j.rates.KRW; if (rate > 0) { try { localStorage.setItem(LS_FX, JSON.stringify({ rate, at: Date.now() })); } catch {} return rate; } }
    } catch {}
  }
  try { const c = JSON.parse(localStorage.getItem(LS_FX) || 'null'); if (c && c.rate > 0) return c.rate; } catch {}
  return 1325;
}

function isFlexTier(g) {
  const m = String(g.model || '').toLowerCase();
  const t = String(g.serviceTier || '').toLowerCase();
  return t === 'flex' || /(?:^|[-_/])flex(?:[-_/]|$)/.test(m);
}

function quote(g) {
  const cfg = { currency: 'USD', adjustment: 'none', cacheTtl: '5m', profiles: {} };
  const profile = CALC.resolveProfile(cfg, g);
  const cost = CALC.compute(g, profile);
  return { profile, cost, currency: profile.currency || 'USD' };
}

function activeText(m) {
  if (m && Array.isArray(m.swipes) && m.swipes[m.swipe_id] != null) return String(m.swipes[m.swipe_id]);
  return String((m && m.content) || '');
}
function stripNonRp(text) {
  return String(text)
    .replace(/```[\s\S]*?```/g, '')                      // fenced code blocks (jsx/html/any lang)
    .replace(/~~~[\s\S]*?~~~/g, '')                       // alt fenced code blocks
    .replace(/<!--[\s\S]*?-->/g, '')                      // html comments
    .replace(/<(style|script)[\s\S]*?<\/\1\s*>/gi, '')    // style/script incl. contents
    .replace(/<\/?[a-zA-Z][^>]*>/g, '');                  // remaining html/jsx tags (keep inner prose)
}
function charCounts(m) {
  const text = activeText(m);
  const stripped = stripNonRp(text);
  // withJsx = total (everything), withoutJsx = net RP text only
  return { withJsx: [...text].length, withoutJsx: [...stripped].length };
}

function assistantRows(ctx) {
  let chatId = null;
  try { chatId = ctx.getActiveChat().chatId || null; } catch {}
  let rows = [];
  try { rows = ctx.messages.getRecent(50) || []; } catch {}
  return rows.filter(m => (!chatId || m.chat_id === chatId) && m.is_user !== true && m.is_system !== true);
}
function latestAssistant(ctx) {
  const rows = assistantRows(ctx);
  return rows.length ? rows[rows.length - 1] : null;
}
// When the user taps a per-message receipt button we pin that message id; the
// panel then shows that message instead of the latest. Cleared on chat change.
let selectedId = null;
function pickMessage(ctx) {
  const rows = assistantRows(ctx);
  if (selectedId) { const hit = rows.find(m => m.id === selectedId); if (hit) return hit; }
  return rows.length ? rows[rows.length - 1] : null;
}
function isPinned(ctx) {
  if (!selectedId) return false;
  const rows = assistantRows(ctx);
  return rows.length > 0 && rows[rows.length - 1].id !== selectedId && rows.some(m => m.id === selectedId);
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fUSD = v => '$' + (Math.abs(v) >= 0.01 || v === 0 ? v.toFixed(2) : v.toFixed(4));
const fTok = n => Number(n || 0).toLocaleString('ko-KR');
const fKRW = v => '₩' + Math.round(v).toLocaleString('ko-KR') + '원';

const ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 7h6M9 11h6M9 15h3"/></svg>';

const CSS = `
.lvr2{font-family:system-ui,-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif}
.lvr2-wrap{padding:8px 2px}
.lvr2-card{position:relative;max-width:420px;margin:0 auto;background:#fdfbff;border:3px solid #c3a9ec;color:#3a2d5c;padding:20px 18px 16px;-webkit-mask:radial-gradient(10px at 50% 0,#0000 96%,#000) top/26px 52%,radial-gradient(10px at 50% 100%,#0000 96%,#000) bottom/26px 52%;-webkit-mask-repeat:repeat-x;mask:radial-gradient(10px at 50% 0,#0000 96%,#000) top/26px 52% repeat-x,radial-gradient(10px at 50% 100%,#0000 96%,#000) bottom/26px 52% repeat-x}
.lvr2-h{text-align:center}
.lvr2-h b{font-size:21px;font-weight:800;letter-spacing:-.3px}
.lvr2-h small{display:block;font-size:11.5px;letter-spacing:4px;color:#b3a6d4;font-weight:700;margin-top:3px}
.lvr2-dash{border-top:2px dashed #ddd0f2;margin:12px 2px 14px}
.lvr2-pill{display:flex;align-items:center;justify-content:space-between;background:#f1eafb;border-radius:14px;padding:11px 14px;margin-bottom:12px;gap:8px}
.lvr2-k{color:#8a7bb8;font-weight:700;font-size:14px}
.lvr2 table{width:100%;border-collapse:collapse;font-size:14px}
.lvr2 .vv b{color:#2f2548}
.lvr2 .mut{color:#a99cc4;font-size:13px}
.lvr2-badge{background:#f3c33d;color:#5a4410;font-weight:800;font-size:12px;padding:4px 10px;border-radius:999px;white-space:nowrap}
.lvr2-chip{display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:7px;font-weight:800;vertical-align:middle;margin-right:4px}
.lvr2-disc{display:flex;align-items:center;justify-content:space-between;background:#fbe2ee;border-radius:12px;padding:10px 14px;margin:12px 0 0;color:#d4568a;font-weight:800;font-size:14px}
.lvr2-rule{border-top:3px solid #8a6ad0;margin:16px 2px 14px}
.lvr2-total{display:flex;align-items:center;justify-content:space-between;background:#efe6fb;border-radius:14px;padding:10px 16px;gap:8px}
.lvr2-total .lab{display:flex;align-items:center;gap:8px;font-size:20px;font-weight:800;color:#2f2548;white-space:nowrap}
.lvr2-total .big{font-size:30px;font-weight:900;color:#f5c200;-webkit-text-stroke:1px #caa200}
.lvr2-total .krw{font-size:15px;font-weight:700;color:#6b5e8c;margin-left:8px}
.lvr2-fx{text-align:center;font-size:12px;color:#a99cc4;margin:10px 0 2px}
.lvr2 details{margin-top:10px}
.lvr2 summary{list-style:none;display:flex;align-items:center;justify-content:space-between;background:#f1eafb;border-radius:12px;padding:9px 14px;font-size:13px;font-weight:700;color:#6b5e8c;cursor:pointer}
.lvr2 summary::-webkit-details-marker{display:none}
.lvr2 .rate{font-size:12.5px;color:#8a7bb8;padding:8px 6px 2px}
.lvr2 .rate>div{display:flex;justify-content:space-between;padding:2px 0}
.lvr2-foot{display:flex;align-items:flex-end;justify-content:space-between;margin-top:16px}
.lvr2-bar{height:32px;flex:1;margin-right:10px;background:repeating-linear-gradient(90deg,#3a2d5c 0 2px,transparent 2px 4px,#3a2d5c 4px 7px,transparent 7px 9px,#3a2d5c 9px 11px,transparent 11px 14px,#3a2d5c 14px 17px,transparent 17px 19px)}
.lvr2-flexset{display:flex;align-items:center;gap:8px;margin-top:12px;font-size:12px;color:#8a7bb8}
.lvr2-flexset input{width:60px;background:#fff;color:#3a2d5c;border:1px solid #d9cdef;border-radius:7px;padding:4px 7px;font:inherit}
.lvr2-flexset button{background:#efe6fb;color:#5a4e77;border:1px solid #d9cdef;border-radius:7px;padding:4px 10px;font:inherit;cursor:pointer}
.lvr2-detect{font-size:11.5px;color:#a99cc4;margin-top:10px}
.lvr2-mflex{display:flex;align-items:center;gap:7px;margin-top:9px;font-size:12px;color:#5a4e77;cursor:pointer;overflow-wrap:anywhere}
.lvr2-mflex input{width:auto;margin:0;flex:none}
.lvr2-note{font-size:11.5px;color:#c98a2e;margin-top:8px;text-align:center}
.lvr2-empty{color:#a99cc4;text-align:center;padding:10px 2px}
.lvr2-msgbtn{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;padding:5px;border:0;border-radius:7px;background:transparent;color:var(--lumiverse-text-muted,#9aa3ae);cursor:pointer;vertical-align:middle;flex:none}
.lvr2-msgbtn:hover{background:var(--lumiverse-fill-hover,#ffffff22);color:var(--lumiverse-primary,#c9a7ff)}
.lvr2-msgbtn svg{width:18px;height:18px}
.lvr2-ov{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;background:rgba(24,16,44,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);padding:18px;box-sizing:border-box}
.lvr2-ov.open{display:flex}
.lvr2-ov-sheet{position:relative;width:min(440px,100%);max-height:88vh;overflow:auto;animation:lvr2pop .18s ease;-webkit-overflow-scrolling:touch}
.lvr2-ov-sheet::-webkit-scrollbar{width:0}
.lvr2-ov-sheet .lvr2-wrap{padding:0}
.lvr2-ov-x{position:absolute;top:14px;right:14px;z-index:3;width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:0;border-radius:50%;background:#efe6fb;color:#6b5e8c;font-size:16px;line-height:1;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.18)}
.lvr2-ov-x:hover{background:#e3d5f7}
@keyframes lvr2pop{from{transform:scale(.96) translateY(6px);opacity:0}to{transform:scale(1) translateY(0);opacity:1}}
`;

function render(root, ctx, fx) {
  const m = pickMessage(ctx);
  const flexPct = readFlexPct();
  const card = body => `<div class="lvr2"><div class="lvr2-wrap"><div class="lvr2-card">${body}</div></div></div>`;
  const pinned = isPinned(ctx);
  const resetChip = pinned ? `<div style="text-align:center;margin-bottom:10px"><span data-lvr2="reset" style="display:inline-block;font-size:12px;color:#8a7bb8;background:#f1eafb;border:1px solid #d9cdef;border-radius:999px;padding:4px 12px;cursor:pointer">↻ 최신 메시지 보기</span></div>` : '';
  const head = `<div class="lvr2-h"><b>🧾 종량제 영수증</b><small>USAGE RECEIPT</small></div><div class="lvr2-dash"></div>` + resetChip;

  if (!m) { root.innerHTML = card(head + `<div class="lvr2-empty">아직 표시할 AI 응답이 없어요.</div>`); return; }

  const cc = charCounts(m);
  const raw = mapUsage(m);
  const g = raw && CALC.normalizeUsage(raw);
  const flexed = g && (isFlexTier(g) || isManualFlex(g.model));

  const modelName = g ? esc(g.model) : '—';
  const badge = flexed ? `<span class="lvr2-badge">⚡FLEX</span>` : '';
  let html = head
    + `<div class="lvr2-pill"><span class="lvr2-k">✦ 모델</span><span style="display:flex;align-items:center;gap:9px;min-width:0"><b style="font-size:17px;color:#2f2548;overflow-wrap:anywhere">${modelName}</b>${badge}</span></div>`
    + `<table>`
    + `<tr><td class="lvr2-k" style="white-space:nowrap">📄 총 글자수</td><td style="text-align:right" class="vv"><b>${fTok(cc.withJsx)}</b>자</td></tr>`
    + `<tr><td class="lvr2-k" style="white-space:nowrap;vertical-align:top">⌨ 순 글자수</td><td style="text-align:right" class="vv"><b>${fTok(cc.withoutJsx)}</b>자<div class="mut" style="font-size:11px;margin-top:1px">(JSX·HTML 제외)</div></td></tr>`
    + `</table><div class="lvr2-dash"></div>`;

  if (!g) {
    html += `<div class="lvr2-note">이 응답의 토큰 사용량 정보가 아직 없어요 (생성 완료 후 표시)</div>`;
    root.innerHTML = card(html); return;
  }

  const { profile, cost } = quote(g);
  const noPrice = profile.priceSource === 'none';
  // Standard list-price reference (far-future timestamp picks the post-promotion
  // standard preset). Comparing it to the effective cost surfaces a maker's own
  // model discount (e.g. introductory/promo rates) — not only flex.
  const gRef = { ...g, messageTimestamp: 4102444800000 };
  const profRef = CALC.resolveProfile({ currency: 'USD', adjustment: 'none', cacheTtl: '5m', profiles: {} }, gRef);
  const costRef = CALC.compute(gRef, profRef);
  const disp = profRef.priceSource !== 'none' ? costRef : cost;

  const completion = Number(g.tokensCompletion || 0), reasoning = Number(g.tokensReasoning || 0), outRate = disp.rates.output;
  const reasoningCost = Math.max(0, disp.out - completion) * outRate / 1e6;
  const inputCost = disp.parts.input + disp.parts.read + disp.parts.write;
  const outputCost = disp.parts.output - reasoningCost;
  const stdCost = disp.total;                                   // list price
  const effCost = cost.total;                                   // maker's effective (promo/off-peak) price
  const flexFactor = (flexed && flexPct > 0) ? (1 - flexPct / 100) : 1;
  const finalUSD = effCost * flexFactor;                        // after maker discount + flex
  const discountAmt = stdCost - finalUSD;
  const discountPct = stdCost > 0 ? Math.round((1 - finalUSD / stdCost) * 100) : 0;
  const u = v => noPrice ? '' : ` <span class="mut">(${fUSD(v)})</span>`;

  html += `<table>`
    + `<tr><td style="padding:6px 0;white-space:nowrap"><span class="lvr2-chip" style="background:#dcebff;color:#3a76c9">→</span><b style="color:#5a4e77">입력</b></td><td style="text-align:right" class="vv"><b>${fTok(g.tokensPrompt)} 토큰</b>${u(inputCost)}</td></tr>`
    + `<tr><td style="padding:6px 0;white-space:nowrap"><span class="lvr2-chip" style="background:#ffe0ee;color:#d45a8c">→</span><b style="color:#5a4e77">출력</b></td><td style="text-align:right" class="vv"><b>${fTok(completion)} 토큰</b>${u(outputCost)}</td></tr>`;
  if (reasoning > 0) html += `<tr><td style="padding:6px 0;white-space:nowrap"><span class="lvr2-chip" style="background:#ece0ff">🧠</span><b style="color:#5a4e77">추론</b></td><td style="text-align:right" class="vv"><b>${fTok(reasoning)} 토큰</b>${u(reasoningCost)}</td></tr>`;
  html += `</table>`;

  if (!noPrice && discountPct > 0 && discountAmt > 5e-7) {
    html += `<div class="lvr2-disc"><span>🏷️ 할인 (−${discountPct}%)</span><span>( − ${fUSD(discountAmt)})</span></div>`;
  }

  html += `<div class="lvr2-rule"></div>`;
  if (noPrice) {
    html += `<div class="lvr2-note">이 모델은 단가표에 없어 「단가 미확인」이에요. 토큰·글자 수만 표시돼요.</div>`;
  } else {
    const krw = finalUSD * fx;
    html += `<div class="lvr2-total"><span class="lab">🪙 총</span><span><b class="big">${fUSD(finalUSD)}</b><span class="krw">(${fKRW(krw)})</span></span></div>`;
    html += `<div class="lvr2-fx">* USD 1 = ₩${fx.toLocaleString('ko-KR', { maximumFractionDigits: 2 })} 원 (실시간 환율 반영)</div>`;
  }

  html += `<details><summary><span>⌄ 오픈라우터 실시간 단가 적용</span><span style="color:#8a7bb8">⤢</span></summary><div class="rate">`;
  if (!noPrice) html += `<div><span>입력 단가</span><span>$${(+cost.rates.input).toFixed(3)} / 1M</span></div>`
    + (cost.read > 0 ? `<div><span>캐시 읽기</span><span>$${(+cost.rates.read).toFixed(3)} / 1M</span></div>` : '')
    + `<div><span>출력 단가</span><span>$${(+cost.rates.output).toFixed(3)} / 1M</span></div>`;
  if (profile.referencePricing) html += `<div style="color:#c98a2e">공식 Standard 단가 기준 참고 예상액</div>`;
  const autoFlex = isFlexTier(g);
  html += `<div class="lvr2-detect">감지된 티어: ${esc(g.serviceTier || '표준(미표기)')}${autoFlex ? ' · flex 자동감지됨' : ''}</div>`;
  html += `<div class="lvr2-flexset"><span>Flex 할인율</span><input data-lvr2="flex" type="number" min="0" max="100" step="any" value="${flexPct}"><span>%</span><button data-lvr2="save">저장</button></div>`;
  if (!autoFlex) html += `<label class="lvr2-mflex"><input type="checkbox" data-lvr2="manualflex" ${isManualFlex(g.model) ? 'checked' : ''}>이 모델을 flex로 취급 (${esc(g.model)})</label>`;
  html += `</div></details>`;

  html += `<div class="lvr2-foot"><div class="lvr2-bar"></div><span style="font-size:15px;color:#9a84cf;font-weight:700;white-space:nowrap;letter-spacing:1px">/ᐠ˵- ⩊ -˵マ</span></div>`;

  root.innerHTML = card(html);
  const input = root.querySelector('[data-lvr2="flex"]'), save = root.querySelector('[data-lvr2="save"]');
  if (save && input) save.onclick = () => { const v = Number(input.value); if (Number.isFinite(v) && v >= 0 && v <= 100) { writeFlexPct(v); draw(ctx, root); } };
  const reset = root.querySelector('[data-lvr2="reset"]');
  if (reset) reset.onclick = () => { selectedId = null; draw(ctx, root); };
  const mflex = root.querySelector('[data-lvr2="manualflex"]');
  if (mflex && g) mflex.onchange = () => { setManualFlex(g.model, mflex.checked); draw(ctx, root); };
}

let lastFx = 1325;
let fxLoaded = false;
function draw(ctx, root) {
  render(root, ctx, lastFx);
  if (!fxLoaded) { fxLoaded = true; fxRate().then(r => { lastFx = r; render(root, ctx, lastFx); }).catch(() => {}); }
}

export function setup(ctx) {
  const doc = document;
  const style = doc.createElement('style');
  style.textContent = CSS;
  doc.head.append(style);

  const panel = doc.createElement('div');

  // Floating popup overlay — the receipt pops up over the chat instead of
  // switching to the drawer tab. The drawer tab stays registered as a full view.
  const overlay = doc.createElement('div');
  overlay.className = 'lvr2-ov';
  const sheet = doc.createElement('div');
  sheet.className = 'lvr2-ov-sheet';
  const closeBtn = doc.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'lvr2-ov-x';
  closeBtn.setAttribute('aria-label', '닫기');
  closeBtn.textContent = '✕';
  const popupBody = doc.createElement('div');
  sheet.append(closeBtn, popupBody);
  overlay.append(sheet);
  doc.body.append(overlay);

  let popupOpen = false;
  const closePopup = () => { popupOpen = false; overlay.classList.remove('open'); };
  const openPopup = id => {
    if (id !== undefined) selectedId = id;
    popupOpen = true;
    overlay.classList.add('open');
    try { draw(ctx, popupBody); } catch {}
  };
  closeBtn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); closePopup(); });
  overlay.addEventListener('click', e => { if (e.target === overlay) closePopup(); });
  const onKey = e => { if (e.key === 'Escape' && popupOpen) closePopup(); };
  doc.addEventListener('keydown', onKey);

  const redraw = () => {
    try { draw(ctx, panel); } catch {}
    if (popupOpen) { try { draw(ctx, popupBody); } catch {} }
  };

  const handles = [];
  const offs = [];
  let tab = null;

  try {
    if (typeof ctx.ui?.registerDrawerTab === 'function') {
      tab = ctx.ui.registerDrawerTab({
        id: 'lv-receipt2', title: '영수증 (new)', shortName: '영수증', headerTitle: '토큰 영수증',
        description: '사용 모델 기준 실시간 단가 · Flex 할인 · 글자 수',
        keywords: ['토큰', '영수증', '비용', 'flex', '플렉스', '할인', '글자수', 'token', 'receipt', 'cost'],
        iconSvg: ICON,
      });
      handles.push(tab);
      tab.root.replaceChildren(panel);
      if (typeof tab.onActivate === 'function') offs.push(tab.onActivate(redraw));
    }
  } catch {}

  try {
    if (typeof ctx.ui?.registerInputBarAction === 'function') {
      const action = ctx.ui.registerInputBarAction({ id: 'lv-receipt2-open', label: '토큰 영수증', iconSvg: ICON });
      handles.push(action);
      if (typeof action.onClick === 'function') offs.push(action.onClick(() => { try { openPopup(null); } catch {} }));
    }
  } catch {}

  // Per-message receipt button, injected next to each assistant message's
  // action buttons (edit/delete/copy/anchor). Tapping it pins that message and
  // opens the receipt panel for it.
  const MSG_SEL = '[data-component="BubbleMessage"],[data-component="MinimalMessage"]';
  const openFor = id => { openPopup(id); };
  function injectButtons() {
    try {
      doc.querySelectorAll(MSG_SEL).forEach(cardEl => {
        if (cardEl.dataset.part === 'user') return;
        const id = cardEl.dataset.messageId;
        if (!id) return;
        const mount = cardEl.querySelector('[data-spindle-mount="message_footer"]') || cardEl;
        if (mount.querySelector('.lvr2-msgbtn')) return;
        const b = doc.createElement('button');
        b.className = 'lvr2-msgbtn';
        b.type = 'button';
        b.title = '영수증';
        b.setAttribute('aria-label', '영수증');
        b.innerHTML = ICON;
        b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); openFor(id); });
        mount.appendChild(b);
      });
    } catch {}
  }
  let scanQueued = false;
  const scheduleScan = () => { if (scanQueued) return; scanQueued = true; queueMicrotask(() => { scanQueued = false; injectButtons(); }); };
  let obs = null;
  try { obs = new MutationObserver(scheduleScan); obs.observe(doc.body, { childList: true, subtree: true }); } catch {}

  try { offs.push(ctx.state.subscribe('chat.active', () => { selectedId = null; redraw(); scheduleScan(); })); } catch {}
  for (const ev of ['GENERATION_ENDED', 'GENERATION_METRICS_READY', 'MESSAGE_SWIPED', 'MESSAGE_EDITED', 'MESSAGE_DELETED']) {
    try { offs.push(ctx.events.on(ev, () => { redraw(); scheduleScan(); })); } catch {}
  }

  redraw();
  injectButtons();

  return () => {
    try { obs && obs.disconnect(); } catch {}
    try { doc.removeEventListener('keydown', onKey); } catch {}
    try { overlay.remove(); } catch {}
    try { doc.querySelectorAll('.lvr2-msgbtn').forEach(b => b.remove()); } catch {}
    for (const off of offs) { try { off && off(); } catch {} }
    for (const h of handles.reverse()) { try { h.destroy && h.destroy(); } catch {} }
    try { style.remove(); } catch {}
    try { panel.remove(); } catch {}
  };
}
