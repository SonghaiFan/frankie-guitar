"""A source-grounded, bilingual essay behind Frankie Guitar.

One app image leads into music and implementation context. No app controls are
reimplemented here. The legacy build retains metadata/brand asset plumbing.
"""
import hashlib
import html
import json
import re
import shutil

H = lambda v: html.escape(str(v), quote=True)
SNAPSHOT='6f47f99c7d356496c0c5fdbbfea2f7eaab388f8d'
CODE=f'https://github.com/SonghaiFan/frankie-guitar/blob/{SNAPSHOT}/'
AUDIO_CODE='https://github.com/SonghaiFan/frankie-guitar/blob/bb992bd40f43e97c5b960aba6f93da0112349ce7/'
DADDARIO='https://www.daddario.com/blogs/guitar/guitarists-guide-to-the-caged-system'
FENDER='https://www.fender.com/articles/setup/standard-tuning-how-eadgbe-came-to-be'
COPY={
'en':{
 'title':'The same chord.\nA different voice.',
 'intro':'Behind Frankie Guitar: the musical relationships and small search engine that turn a chord name into places on the neck.',
 'open':'Open the chord finder','nav':'Inside the engine','label':'Behind Frankie Guitar',
 'alt':'Real Frankie Guitar app with C major in standard tuning: chord controls and the wooden fretboard.',
 'caption':'C major, standard tuning. One view from the actual app.',
 'lead':'A guitar gives the same note several addresses. That makes its neck expressive, but it also makes a chord name an incomplete set of directions.',
 'chord_title':'A chord is not\na fingering.',
 'chord_p1':'C major names a relationship: the root, major third and perfect fifth. In the app’s interval definitions, that is 0, 4 and 7 semitones above C. The pitch classes are C, E and G.',
 'chord_p2':'A voicing decides where those notes sit, which octaves they occupy and which ones repeat. These two standard-tuned examples contain the same three pitch classes, but distribute them differently across the sounding strings. That is why “another C chord” can have a different register and texture without becoming a different harmony.',
 'open_c':'Open C voicing','a_c':'A-form C voicing','identity':'Both reduce to the same pitch classes: C · E · G.',
 'figure_note':'Pitch sequences are calculated from the app’s standard-tuning MIDI notes and these two documented fret patterns; no audio is simulated on this page.',
 'chord_source':'Chord formulas and pitch calculation',
 'caged_title':'Five forms,\none connected neck.',
 'caged_p1':'CAGED organizes familiar C, A, G, E and D major forms into a map of the neck. Moving a form changes its location; choosing the right root lets another form express the same harmony. “A-form C” describes the pattern and the chord separately.',
 'caged_p2':'The geometry depends on tuning. Standard E A D G B E is mostly fourths, interrupted by a major third between G and B. A uniform transposition, including a capo, preserves those adjacent distances. Retuning individual strings can change them.',
 'tuning_caption':'Standard tuning, low string to high string. Numbers are semitones between adjacent open strings.',
 'caged_p3':'The app separates finding a voicing from naming a familiar form. Its CAGED letter is assigned only when a candidate exactly fits one of five major-form templates, including the root anchor and muted strings, under the standard interval pattern. Another tuning can still produce voicings without receiving that letter.',
 'caged_source':'CAGED musical context','tuning_source':'Why standard tuning has this geometry','badge_source':'The app’s exact form recognizer',
 'engine_title':'Harmony becomes\na search problem.',
 'engine_p1':'The engine starts with the chord’s target pitch classes. For each string, it keeps frets that produce one of those notes, plus the option to mute the string. The capo shifts the starting pitch before that calculation.',
 'equation':'pitch class = (open string + capo + fret) mod 12',
 'engine_p2':'It then builds candidates string by string. A branch ends early when too few strings remain to cover the missing notes, when the first sounding string misses the requested bass, or when its span and simplified fingering rules reject the shape. Complete candidates must cover every target pitch class.',
 'engine_p3':'Search and preference are different decisions. A later pass removes a shape when another keeps its sounding frets and adds strings. The remaining candidates are ordered first by lower fret position, then by form-related preferences and measures such as fretted-note count and span. A partial CAGED similarity score is a later tie-breaker; it is not the exact letter-badge test.',
 'engine_p4':'This is a bounded, deterministic search rather than a learned judgment of the best fingering. Its search budget is 10,000 recursive visits. Its ergonomic rules narrow the possibilities, but do not prove that every returned shape suits every hand or that every possible fingering was found.',
 'engine_source':'Enumeration and pruning','ranking_source':'Filtering, ranking and the search bound',
 'sound_title':'From a number\nto a pluck.',
 'sound_p1':'A shape becomes audible through a second representation. The audio engine maps a string and relative fret to a MIDI note, then selects a recorded acoustic guitar note. Web Audio plays one of 43 steel-string samples from Mohammed Alkooheji’s Acoustic Guitar Notes Dataset (CC BY-SA 4.0), with a short gain envelope.',
 'sound_p2':'For a chord, the strings are scheduled with a slight delay from low-string index to high-string index. The result uses real guitar recordings; pitches outside the recorded D2–G♯5 range shift the nearest sample. The visual map and the sound meet at the same underlying pitch calculation.',
 'signal':['Pitch','Recording','Playback rate','Envelope'],
 'sound_source':'Read the sample playback engine','end':'The useful connection is between a name, a place and a sound. CAGED helps organize that connection; the app makes one implementation of it visible.',
 'sources':'Sources & further reading','research':'Research notes','source_code':'Source code',
},
'zh':{
 'title':'同一个和弦，\n不同的声音。',
 'intro':'Frankie Guitar 背后的音乐关系与小型搜索引擎：一个和弦名称，怎样变成琴颈上的位置。',
 'open':'打开和弦工具','nav':'引擎内部','label':'Frankie Guitar 背后',
 'alt':'真实 Frankie Guitar 应用：标准调弦的 C 大三和弦、和弦控件与木质指板。',
 'caption':'C 大三和弦，标准调弦，来自真实应用的一幅画面。',
 'lead':'同一个音，在吉他上可以有好几个地址。这让琴颈充满表现力，也让一个和弦名称不足以说明手指该放在哪里。',
 'chord_title':'和弦，不等于\n一种指法。',
 'chord_p1':'C 大三和弦描述的是一组关系：根音、大三度与纯五度。在应用的音程定义中，它们是高于 C 的 0、4、7 个半音，对应 C、E、G 三种音级。',
 'chord_p2':'具体的音符排列（voicing）决定这些音放在哪里、处于哪个八度，以及哪些音重复。下面两个标准调弦的例子都包含 C、E、G，却在实际发声的琴弦上采用不同的排列。因此，另一个 C 和弦可以有不同的音区和质感，而不必变成另一种和声。',
 'open_c':'开放 C 指型的音符排列','a_c':'A 形状 C 和弦的音符排列','identity':'两者归于相同的音级：C · E · G。',
 'figure_note':'音高序列由应用的标准调弦 MIDI 基准与这两个已记录的品位数组计算而来；这里不模拟声音。',
 'chord_source':'和弦公式与音高计算',
 'caged_title':'五个形状，\n连起一条琴颈。',
 'caged_p1':'CAGED 把熟悉的 C、A、G、E、D 大三和弦形状组织成一张琴颈地图。移动形状会改变位置；找到合适的根音，另一种形状也能表达同一个和弦。“A 形状的 C 和弦”分别说明了指法模式与和弦名称。',
 'caged_p2':'这套几何关系依赖调弦。标准 E A D G B E 大多相隔纯四度，但 G 与 B 之间是大三度。整体移调，包括使用变调夹，会保留相邻琴弦间的距离；单独改变某根弦，则可能改变它。',
 'tuning_caption':'标准调弦，从低音弦到高音弦。数字表示相邻空弦之间的半音数。',
 'caged_p3':'应用把“找到音符排列”与“识别熟悉的形状”分开处理。只有在相邻音程符合标准调弦，并且根音锚点、品位偏移和不发声琴弦都精确符合五种大三和弦模板之一时，才会给出 CAGED 字母。其他调弦仍能生成音符排列，只是不一定获得这个字母。',
 'caged_source':'CAGED 的音乐背景','tuning_source':'标准调弦的几何关系','badge_source':'应用中的精确形状识别',
 'engine_title':'让和声，成为\n一个搜索问题。',
 'engine_p1':'引擎首先建立和弦所需的目标音级集合。对每根弦，只保留能够产生目标音的品位，以及不弹这根弦的选项。变调夹会先改变起始音高，再进行这一步计算。',
 'equation':'音级 =（空弦 + 变调夹 + 品位）mod 12',
 'engine_p2':'接着，它逐根弦构造候选。如果剩下的弦不足以覆盖缺少的音、第一根发声弦不符合指定的低音，或者跨度和简化指法规则拒绝了这个形状，搜索就提前结束这条分支。完整候选必须包含全部目标音级。',
 'engine_p3':'搜索与偏好是两个决定。后续步骤会移除一种候选：另一种候选保留了它已有的发声品位，同时多弹几根弦。剩下的结果先按较低品位排序，再考虑形状相关偏好、按弦音数量、跨度等因素。局部的 CAGED 相似度用于后续比较，并不是精确字母标签的判定。',
 'engine_p4':'这是一个有边界的确定性搜索，不是学习出来的“最佳指法”判断。它的递归访问预算为 10,000 次。简化的人体工学规则可以缩小范围，却不能证明每个结果适合每一双手，也不能保证穷尽所有可能的指法。',
 'engine_source':'候选枚举与剪枝','ranking_source':'过滤、排序与搜索边界',
 'sound_title':'让一个数字，\n成为一次拨弦。',
 'sound_p1':'指型通过第二种表示变得可听见。音频引擎先将琴弦与相对品位换算成 MIDI 音高，再选择真实的原声吉他录音。Web Audio 播放 Mohammed Alkooheji 的 Acoustic Guitar Notes Dataset（CC BY-SA 4.0）中的 43 个钢弦采样，并添加短音量包络。',
 'sound_p2':'播放和弦时，程序按从低音弦索引到高音弦索引的顺序，略微错开各音的起始时间。声音来自真实吉他录音；超出 D2–G♯5 录音范围的音高，通过最近的采样变调播放。指板地图与声音，最终在同一套音高计算上相遇。',
 'signal':['音高','录音','播放速率','包络'],
 'sound_source':'阅读采样播放引擎','end':'真正有用的连接，在名称、位置与声音之间。CAGED 帮助组织这层关系，应用则把其中一种实现呈现出来。',
 'sources':'来源与延伸阅读','research':'研究记录','source_code':'源代码',
}}

def redesign(repo,out):
    cfg=json.loads((repo/'site/project.json').read_text())
    shutil.copy(repo/'site/landing.css',out/'landing.css')
    revision=hashlib.sha256((repo/'site/landing.css').read_bytes()).hexdigest()[:12]
    def source(url,label):return f'<a href="{H(url)}">{H(label)} ↗</a>'
    for lang in ['en','zh']:
        zh=lang=='zh';p='../' if zh else './';page=out/'zh/index.html' if zh else out/'index.html'
        original=page.read_text();c=COPY[lang]
        main=re.search(r'<main\b[^>]*>.*?</main>',original,re.S)
        if not main:raise ValueError('Original Guitar main missing')
        paragraphs=lambda *keys:''.join(f'<p>{H(c[k])}</p>' for k in keys)
        heading=lambda key:H(c[key]).replace('\n','<br>')
        notes=lambda values:''.join(f'<span>{n}<sub>{octave}</sub></span>' for n,octave in values)
        voice= f'''<figure class="voicing-proof"><div><figcaption>{H(c['open_c'])}</figcaption><div class="pitch-line">{notes([('C',3),('E',3),('G',3),('C',4),('E',4)])}</div></div><div><figcaption>{H(c['a_c'])}</figcaption><div class="pitch-line">{notes([('C',3),('G',3),('C',4),('E',4),('G',4)])}</div></div><p class="identity">{H(c['identity'])}</p><p class="figure-note">{H(c['figure_note'])}</p></figure>'''
        tuning=''.join(f'<b>{note}</b>'+ (f'<small>{gap}</small>' if gap else '') for note,gap in [('E','5'),('A','5'),('D','5'),('G','4'),('B','5'),('E','')])
        content=f'''<main id="main" class="shell">
<section class="opening"><div class="opening-copy"><p class="eyebrow">{H(c['label'])}</p><h1>{heading('title')}</h1><p class="intro">{H(c['intro'])}</p><a class="button" href="{H(cfg['app_url'])}">{H(c['open'])}<span aria-hidden="true">↗</span></a></div><figure class="app-scene" id="screens"><img src="{p}media/caged-c.png" alt="{H(c['alt'])}" width="1480" height="1259" fetchpriority="high"><figcaption>{H(c['caption'])}</figcaption></figure></section>
<div class="essay-lead"><p>{H(c['lead'])}</p></div>
<article class="essay">
<section class="essay-section" id="harmony"><h2>{heading('chord_title')}</h2><div class="prose">{paragraphs('chord_p1','chord_p2')}{voice}<p class="sources">{source(CODE+'constants.ts#L75-L79',c['chord_source'])} · {source(AUDIO_CODE+'utils/audioEngine.ts#L7-L52','MIDI')}</p></div></section>
<section class="essay-section" id="caged"><h2>{heading('caged_title')}</h2><div class="prose">{paragraphs('caged_p1')}<p class="sources">{source(DADDARIO,c['caged_source'])}</p>{paragraphs('caged_p2')}<figure class="tuning-figure"><div class="tuning-line" aria-label="E A D G B E; 5 5 5 4 5">{tuning}</div><figcaption>{H(c['tuning_caption'])}</figcaption></figure><p class="sources">{source(FENDER,c['tuning_source'])}</p>{paragraphs('caged_p3')}<p class="sources">{source(CODE+'utils/chordEngine.ts#L184-L239',c['badge_source'])}</p></div></section>
<section class="essay-section" id="use"><h2 id="features">{heading('engine_title')}</h2><div class="prose">{paragraphs('engine_p1')}<p class="equation">{H(c['equation'])}</p>{paragraphs('engine_p2')}<p class="sources">{source(CODE+'utils/chordEngine.ts#L246-L396',c['engine_source'])}</p>{paragraphs('engine_p3','engine_p4')}<p class="sources">{source(CODE+'utils/chordEngine.ts#L294-L497',c['ranking_source'])}</p></div></section>
<section class="essay-section" id="start"><h2>{heading('sound_title')}</h2><div class="prose">{paragraphs('sound_p1')}<div class="signal-chain" aria-label="{H(' → '.join(c['signal']))}">{''.join('<span>'+H(s)+'</span>'+('<i aria-hidden="true">→</i>' if i<3 else '') for i,s in enumerate(c['signal']))}</div>{paragraphs('sound_p2')}<p class="sources">{source(AUDIO_CODE+'utils/audioEngine.ts#L19-L113',c['sound_source'])}</p></div></section>
</article><div class="essay-end"><p>{H(c['end'])}</p><nav aria-label="{H(c['sources'])}">{source(DADDARIO,'D’Addario: CAGED')}{source(FENDER,'Fender: EADGBE')}{source('https://github.com/'+cfg['repository'],c['source_code'])}</nav></div></main>'''
        original=original[:main.start()]+content+original[main.end():]
        original=re.sub(r'<link rel="stylesheet" href="[^\"]*style.css">','',original)
        original=re.sub(r'<script src="[^\"]*demo.js" defer></script>','',original)
        original=original.replace('</head>',f'<link rel="stylesheet" href="{p}landing.css?v={revision}"></head>')
        how_label=cfg['content'][lang].get('how') or cfg['content'][lang].get('nav_features','')
        if how_label: original=original.replace(H(how_label),H(c['nav']))
        description=H(c['intro'])
        original=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{description}">',original)
        original=re.sub(r'<meta property="og:description" content="[^"]*">',f'<meta property="og:description" content="{description}">',original)
        original=re.sub(r'<title>.*?</title>',f'<title>Frankie Guitar | {H(c["label"])}</title>',original)
        page.write_text(original)
