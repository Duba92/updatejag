import { n as __esmMin, r as __exportAll } from "../_runtime.mjs";
import { a as init_dist$2, n as render, r as ElementType, t as init_dist$1 } from "./dom-serializer+[...].mjs";
import { a as isCDATA, c as isText, n as init_dist$3, o as isComment, r as hasChildren, s as isTag } from "./domhandler.mjs";
//#region ../node_modules/.bun/domutils@4.1.2/node_modules/domutils/dist/querying.js
function filter(isMatch, node, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	return find(isMatch, Array.isArray(node) ? node : [node], shouldRecurse, limit);
}
function find(isMatch, nodes, shouldRecurse, limit) {
	const result = [];
	if (limit <= 0) return result;
	if (!shouldRecurse) {
		const searchedNodes = Array.isArray(nodes) ? nodes : [nodes];
		for (let index = 0; index < searchedNodes.length; index++) {
			const node = searchedNodes[index];
			if (!isMatch(node)) continue;
			result.push(node);
			if (--limit <= 0) break;
		}
		return result;
	}
	/** Stack of the arrays we are looking at. */
	const nodeStack = [Array.isArray(nodes) ? nodes : [nodes]];
	/** Stack of the indices within the arrays. */
	const indexStack = [0];
	while (true) {
		const top = nodeStack.length - 1;
		if (indexStack[top] >= nodeStack[top].length) {
			if (indexStack.length === 1) return result;
			nodeStack.pop();
			indexStack.pop();
			continue;
		}
		const element = nodeStack[top][indexStack[top]++];
		if (isMatch(element)) {
			result.push(element);
			if (--limit <= 0) return result;
		}
		if (hasChildren(element) && element.children.length > 0) {
			indexStack.push(0);
			nodeStack.push(element.children);
		}
	}
}
function findOne(isMatch, nodes, shouldRecurse = true) {
	const searchedNodes = Array.isArray(nodes) ? nodes : [nodes];
	for (const node of searchedNodes) {
		if (isTag(node) && isMatch(node)) return node;
		if (!(shouldRecurse && hasChildren(node))) continue;
		const { children } = node;
		if (children.length > 0) {
			const found = findOneNested(isMatch, children, 1);
			if (found) return found;
		}
	}
	return null;
}
/**
* `findOne` that recurses for the first levels of nesting only.
*
* @param isMatch Function to test nodes on.
* @param nodes Array of nodes to search.
* @param depth Number of levels above `nodes` that were searched recursively.
* @returns The first node that passes `isMatch`.
*/
function findOneNested(isMatch, nodes, depth) {
	if (depth > 256) {
		const root = nodes[Symbol.iterator]();
		const stack = [{
			iterator: root,
			next: root.next
		}];
		let found = null;
		let failure;
		try {
			while (stack.length > 0) {
				const list = stack.pop();
				const next = Reflect.apply(list.next, list.iterator, []);
				if (next.done) continue;
				const node = next.value;
				stack.push(list);
				if (isTag(node) && isMatch(node)) {
					found = node;
					break;
				}
				if (!hasChildren(node)) continue;
				const { children } = node;
				if (children.length > 0) {
					const iterator = children[Symbol.iterator]();
					stack.push({
						iterator,
						next: iterator.next
					});
				}
			}
		} catch (error) {
			failure = { error };
		}
		while (stack.length > 0) try {
			stack.pop()?.iterator.return?.();
		} catch (error) {
			failure ??= { error };
		}
		if (failure) throw failure.error;
		return found;
	}
	for (const node of nodes) {
		if (isTag(node) && isMatch(node)) return node;
		if (!hasChildren(node)) continue;
		const { children } = node;
		if (children.length > 0) {
			const found = findOneNested(isMatch, children, depth + 1);
			if (found) return found;
		}
	}
	return null;
}
/**
* Checks if a tree of nodes contains at least one node passing a test.
*
* @category Querying
* @param isMatch Function to test nodes on.
* @param nodes Array of nodes to search.
* @returns Whether a tree of nodes contains at least one node passing the test.
*/
function existsOne(isMatch, nodes) {
	return findOne(isMatch, nodes) !== null;
}
function findAll(isMatch, nodes) {
	const result = [];
	const nodeStack = [Array.isArray(nodes) ? nodes : [nodes]];
	const indexStack = [0];
	while (true) {
		const top = nodeStack.length - 1;
		if (indexStack[top] >= nodeStack[top].length) {
			if (nodeStack.length === 1) return result;
			nodeStack.pop();
			indexStack.pop();
			continue;
		}
		const element = nodeStack[top][indexStack[top]++];
		if (isTag(element) && isMatch(element)) result.push(element);
		if (hasChildren(element) && element.children.length > 0) {
			indexStack.push(0);
			nodeStack.push(element.children);
		}
	}
}
var init_querying = __esmMin((() => {
	init_dist$3();
}));
//#endregion
//#region ../node_modules/.bun/domutils@4.1.2/node_modules/domutils/dist/traversal.js
/**
* Get a node's children.
*
* @category Traversal
* @param element Node to get the children of.
* @returns `element`'s children, or an empty array.
*/
function getChildren(element) {
	return hasChildren(element) ? element.children : [];
}
function getParent(element) {
	return element.parent || null;
}
/**
* Gets an elements siblings, including the element itself.
*
* Attempts to get the children through the element's parent first. If we don't
* have a parent (the element is a root node), we walk the element's `prev` &
* `next` to get all remaining nodes.
*
* @category Traversal
* @param element Element to get the siblings of.
* @returns `element`'s siblings, including `element`.
*/
function getSiblings(element) {
	const parent = getParent(element);
	if (parent != null) return getChildren(parent);
	const siblings = [element];
	let { prev, next } = element;
	while (prev != null) {
		siblings.push(prev);
		({prev} = prev);
	}
	if (siblings.length > 1) siblings.reverse();
	while (next != null) {
		siblings.push(next);
		({next} = next);
	}
	return siblings;
}
/**
* Gets an attribute from an element.
*
* @category Traversal
* @param element Element to check.
* @param name Attribute name to retrieve.
* @returns The element's attribute value, or `undefined`.
*/
function getAttributeValue(element, name) {
	const { attribs } = element;
	return attribs != null && Object.hasOwn(attribs, name) ? attribs[name] : void 0;
}
/**
* Checks whether an element has an attribute.
*
* @category Traversal
* @param element Element to check.
* @param name Attribute name to look for.
* @returns Returns whether `element` has the attribute `name`.
*/
function hasAttrib(element, name) {
	const { attribs } = element;
	return attribs != null && Object.hasOwn(attribs, name) && attribs[name] != null;
}
/**
* Get the tag name of an element.
*
* @category Traversal
* @param element The element to get the name for.
* @returns The tag name of `element`.
*/
function getName(element) {
	return element.name;
}
/**
* Returns the next element sibling of a node.
*
* @category Traversal
* @param element The element to get the next sibling of.
* @returns `element`'s next sibling that is a tag, or `null` if there is no next
* sibling.
*/
function nextElementSibling(element) {
	let { next } = element;
	while (next !== null && !isTag(next)) ({next} = next);
	return next;
}
/**
* Returns the previous element sibling of a node.
*
* @category Traversal
* @param element The element to get the previous sibling of.
* @returns `element`'s previous sibling that is a tag, or `null` if there is no
* previous sibling.
*/
function prevElementSibling(element) {
	let { prev } = element;
	while (prev !== null && !isTag(prev)) ({prev} = prev);
	return prev;
}
var init_traversal = __esmMin((() => {
	init_dist$3();
}));
//#endregion
//#region ../node_modules/.bun/domutils@4.1.2/node_modules/domutils/dist/legacy.js
/**
* Returns a function to check whether a node has an attribute with a particular
* value.
*
* @param attrib Attribute to check.
* @param value Attribute value to look for.
* @returns A function to check whether the a node has an attribute with a
*   particular value.
*/
function getAttribCheck(attrib, value) {
	if (typeof value === "function") return (element) => isTag(element) && value(getAttributeValue(element, attrib));
	return (element) => isTag(element) && getAttributeValue(element, attrib) === value;
}
/**
* Returns a function that returns `true` if either of the input functions
* returns `true` for a node.
*
* @param isFirstMatch First function to combine.
* @param isSecondMatch Second function to combine.
* @returns A function taking a node and returning `true` if either of the input
*   functions returns `true` for the node.
*/
function combineFuncs(isFirstMatch, isSecondMatch) {
	return (element) => isFirstMatch(element) || isSecondMatch(element);
}
/**
* Returns a function that executes all checks in `options` and returns `true`
* if any of them match a node.
*
* @param options An object describing nodes to look for.
* @returns A function that executes all checks in `options` and returns `true`
*   if any of them match a node.
*/
function compileTest(options) {
	const funcs = Object.entries(options).map(([key, value]) => Object.hasOwn(Checks, key) ? Checks[key](value) : getAttribCheck(key, value));
	return funcs.length === 0 ? null : funcs.reduce(combineFuncs);
}
/**
* Checks whether a node matches the description in `options`.
*
* @category Legacy Query Functions
* @param options An object describing nodes to look for.
* @param node The element to test.
* @returns Whether the element matches the description in `options`.
*/
function testElement(options, node) {
	const test = compileTest(options);
	return test ? test(node) : true;
}
/**
* Returns all nodes that match `options`.
*
* @category Legacy Query Functions
* @param options An object describing nodes to look for.
* @param nodes Nodes to search through.
* @param shouldRecurse Also consider child nodes.
* @param limit Maximum number of nodes to return.
* @returns All nodes that match `options`.
*/
function getElements(options, nodes, shouldRecurse, limit = Number.POSITIVE_INFINITY) {
	const test = compileTest(options);
	return test ? filter(test, nodes, shouldRecurse, limit) : [];
}
/**
* Returns the node with the supplied ID.
*
* @category Legacy Query Functions
* @param id The unique ID attribute value to look for.
* @param nodes Nodes to search through.
* @param shouldRecurse Also consider child nodes.
* @returns The node with the supplied ID.
*/
function getElementById(id, nodes, shouldRecurse = true) {
	if (!Array.isArray(nodes)) nodes = [nodes];
	return findOne(getAttribCheck("id", id), nodes, shouldRecurse);
}
/**
* Returns all nodes with the supplied `tagName`.
*
* @category Legacy Query Functions
* @param tagName Tag name to search for.
* @param nodes Nodes to search through.
* @param shouldRecurse Also consider child nodes.
* @param limit Maximum number of nodes to return.
* @returns All nodes with the supplied `tagName`.
*/
function getElementsByTagName(tagName, nodes, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	return filter(Checks["tag_name"](tagName), nodes, shouldRecurse, limit);
}
/**
* Returns all nodes with the supplied `className`.
*
* @category Legacy Query Functions
* @param className Class name to search for.
* @param nodes Nodes to search through.
* @param shouldRecurse Also consider child nodes.
* @param limit Maximum number of nodes to return.
* @returns All nodes with the supplied `className`.
*/
function getElementsByClassName(className, nodes, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	return filter(getAttribCheck("class", className), nodes, shouldRecurse, limit);
}
/**
* Returns all nodes with the supplied `type`.
*
* @category Legacy Query Functions
* @param type Element type to look for.
* @param nodes Nodes to search through.
* @param shouldRecurse Also consider child nodes.
* @param limit Maximum number of nodes to return.
* @returns All nodes with the supplied `type`.
*/
function getElementsByTagType(type, nodes, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	return filter(Checks["tag_type"](type), nodes, shouldRecurse, limit);
}
var Checks;
var init_legacy = __esmMin((() => {
	init_dist$3();
	init_querying();
	init_traversal();
	Checks = {
		tag_name(name) {
			if (typeof name === "function") return (element) => isTag(element) && name(element.name);
			if (name === "*") return isTag;
			return (element) => isTag(element) && element.name === name;
		},
		tag_type(type) {
			if (typeof type === "function") return (element) => type(element.type);
			return (element) => element.type === type;
		},
		tag_contains(data) {
			if (typeof data === "function") return (element) => isText(element) && data(element.data);
			return (element) => isText(element) && element.data === data;
		}
	};
}));
//#endregion
//#region ../node_modules/.bun/domutils@4.1.2/node_modules/domutils/dist/stringify.js
/**
* @category Stringify
* @deprecated Use the `dom-serializer` module directly.
* @param node Node to get the outer HTML of.
* @param options Options for serialization.
* @returns `node`'s outer HTML.
*/
function getOuterHTML(node, options) {
	return render(node, options);
}
/**
* @category Stringify
* @deprecated Use the `dom-serializer` module directly.
* @param node Node to get the inner HTML of.
* @param options Options for serialization.
* @returns `node`'s inner HTML.
*/
function getInnerHTML(node, options) {
	return hasChildren(node) ? node.children.map((node) => getOuterHTML(node, options)).join("") : "";
}
/**
* Get a node's inner text. Same as `textContent`, but inserts newlines for `<br>` tags. Ignores comments.
*
* @category Stringify
* @deprecated Use `textContent` instead.
* @param node Node to get the inner text of.
* @returns `node`'s inner text.
*/
function getText(node) {
	return collectText(node, "getText");
}
/**
* Get a node's text content. Ignores comments.
*
* @category Stringify
* @param node Node to get the text content of.
* @returns `node`'s text content.
* @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent}
*/
function textContent(node) {
	return collectText(node, "textContent");
}
/**
* Get a node's inner text, ignoring `<script>` and `<style>` tags. Ignores comments.
*
* @category Stringify
* @param node Node to get the inner text of.
* @returns `node`'s inner text.
* @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Node/innerText}
*/
function innerText(node) {
	if (Array.isArray(node)) return node.map(innerText).join("");
	return collectText(node.type === ElementType.Root ? node.children : node, "innerText");
}
/**
* Concatenates the text of `node` and its descendants.
*
* @param node Node or nodes to read; holes in sparse arrays are skipped.
* @param rule The text function whose rules apply to each node.
* @returns The text of `node`.
*/
function collectText(node, rule) {
	let nodes = Array.isArray(node) ? node : readNode(node, rule);
	if (typeof nodes === "string") return nodes;
	let end = nodes.length;
	if (end === 0) return "";
	let text = "";
	let parts = end > 1024 ? [] : void 0;
	const parents = [];
	const indices = [];
	const ends = [];
	let depth = 0;
	let index = 0;
	while (true) {
		if (index >= end) {
			if (depth === 0) return parts ? parts.join("") : text;
			nodes = parents[--depth];
			index = indices[depth];
			end = ends[depth];
			continue;
		}
		const current = nodes[index++];
		if (current === void 0) continue;
		const result = readNode(current, rule);
		if (typeof result === "string") if (parts) {
			if (result.length > 0) parts.push(result);
		} else text += result;
		else if (result.length > 0) {
			if (index < end) {
				parents[depth] = nodes;
				indices[depth] = index;
				ends[depth++] = end;
			}
			nodes = result;
			end = nodes.length;
			index = 0;
			if (!parts && end > 1024) parts = [text];
		}
	}
}
/**
* @param node Node to read.
* @param rule The text function whose rules apply.
* @returns The text of `node` itself, or the children its text is made of.
*/
function readNode(node, rule) {
	if (isText(node)) return node.data;
	if (rule === "getText") {
		if (isTag(node)) return node.name === "br" ? "\n" : node.children;
		return isCDATA(node) ? node.children : "";
	}
	if (rule === "textContent") return !isComment(node) && hasChildren(node) ? node.children : "";
	return (node.type === ElementType.Tag || isCDATA(node)) && hasChildren(node) ? node.children : "";
}
var init_stringify = __esmMin((() => {
	init_dist$1();
	init_dist$2();
	init_dist$3();
}));
//#endregion
//#region ../node_modules/.bun/domutils@4.1.2/node_modules/domutils/dist/feeds.js
/**
* Get the feed object from the root of a DOM tree.
*
* @category Feeds
* @param document The DOM to extract the feed from.
* @returns The feed.
*/
function getFeed(document) {
	const feedRoot = getOneElement(isValidFeed, document);
	if (!feedRoot) return null;
	const isAtom = feedRoot.name === "feed";
	const itemName = isAtom ? "entry" : "item";
	const items = [];
	const lists = [feedRoot.children];
	const indices = [0];
	while (lists.length > 0) {
		const top = lists.length - 1;
		if (indices[top] >= lists[top].length) {
			lists.pop();
			indices.pop();
			continue;
		}
		const node = lists[top][indices[top]++];
		if (isTag(node) && node.name === itemName) items.push(node);
		else if (hasChildren(node)) {
			lists.push(node.children);
			indices.push(0);
		}
	}
	if (isAtom) return getAtomFeed(feedRoot, items);
	return getRssFeed(feedRoot, items);
}
/**
* Parse an Atom feed.
*
* @param feedRoot The root of the feed.
* @param items The entries of the feed.
* @returns The parsed feed.
*/
function getAtomFeed(feedRoot, items) {
	const childs = feedRoot.children;
	const feed = {
		type: "atom",
		items: items.map((item) => {
			const { children } = item;
			const entry = { media: getMediaElements(children) };
			addConditionally(entry, "id", "id", children);
			addConditionally(entry, "title", "title", children);
			const href = getAtomLink(children);
			if (href) entry.link = href;
			const description = fetch("summary", children) || fetch("content", children);
			if (description) entry.description = description;
			const pubDate = fetch("published", children) || fetch("updated", children);
			if (pubDate) entry.pubDate = new Date(pubDate);
			return entry;
		})
	};
	addConditionally(feed, "id", "id", childs);
	addConditionally(feed, "title", "title", childs);
	const href = getAtomLink(childs);
	if (href) feed.link = href;
	addConditionally(feed, "description", "subtitle", childs);
	const updated = fetch("updated", childs);
	if (updated) feed.updated = new Date(updated);
	const author = getAtomFeedAuthorEmail(childs);
	if (author) feed.author = author;
	return feed;
}
/**
* Get the email of the feed's author: the first direct feed author with an
* email, else the first author with one inside the feed's other elements.
*
* In HTML mode, an element written self-closing, such as
* `<category term="x"/>`, stays open around the elements after it, so the
* feed's author can end up inside it. Authors of entries and of embedded
* feeds, and authors inside authors, are never used.
*
* @param nodes Children of the feed.
* @returns The email, if any.
*/
function getAtomFeedAuthorEmail(nodes) {
	for (const node of nodes) {
		if (!isTag(node) || node.name !== "author") continue;
		const email = getAuthorEmail(node);
		if (email) return email;
	}
	const stack = [];
	let children = nodes;
	let index = 0;
	while (true) {
		if (index === children.length) {
			const frame = stack.pop();
			if (!frame) return void 0;
			({children, index} = frame);
			continue;
		}
		const node = children[index++];
		if (isTag(node)) {
			const { name } = node;
			if (name === "entry" || name === "feed") continue;
			if (name === "author") {
				if (children !== nodes) {
					const email = getAuthorEmail(node);
					if (email) return email;
				}
				continue;
			}
		} else if (!hasChildren(node)) continue;
		const descendants = node.children;
		if (descendants.length === 0) continue;
		if (index < children.length) stack.push({
			children,
			index
		});
		children = descendants;
		index = 0;
	}
}
/**
* Get the email of an Atom author. In HTML mode, an element written
* self-closing before the email stays open, so the email can end up inside
* it; authors inside the author are skipped, also within the email's text.
*
* @param author The author element.
* @returns The email, or an empty string.
*/
function getAuthorEmail(author) {
	const stack = [author];
	let isInEmail = false;
	let text = "";
	for (let node = stack.pop(); node; node = stack.pop()) {
		if (isInEmail) {
			if (isText(node)) text += node.data;
		} else if (isTag(node) && node.name === "email") {
			isInEmail = true;
			stack.length = 0;
		}
		if (!hasChildren(node)) continue;
		const { children } = node;
		for (let index = children.length - 1; index >= 0; index--) {
			const child = children[index];
			if (!isTag(child) || child.name !== "author") stack.push(child);
		}
	}
	return trimCopy(text);
}
/**
* Parse a RSS feed.
*
* @param feedRoot The root of the feed.
* @param items The items of the feed.
* @returns The parsed feed.
*/
function getRssFeed(feedRoot, items) {
	const childs = getOneElement("channel", feedRoot.children)?.children ?? [];
	const feed = {
		type: feedRoot.name.substr(0, 3),
		id: "",
		items: items.map((item) => {
			const { children } = item;
			const entry = { media: getMediaElements(children) };
			addConditionally(entry, "id", "guid", children);
			addConditionally(entry, "title", "title", children);
			addConditionally(entry, "link", "link", children);
			addConditionally(entry, "description", "description", children);
			const pubDate = fetch("pubDate", children) || fetch("dc:date", children);
			if (pubDate) entry.pubDate = new Date(pubDate);
			return entry;
		})
	};
	addConditionally(feed, "title", "title", childs);
	addConditionally(feed, "link", "link", childs);
	addConditionally(feed, "description", "description", childs);
	const updated = fetch("lastBuildDate", childs);
	if (updated) feed.updated = new Date(updated);
	addConditionally(feed, "author", "managingEditor", childs, true);
	return feed;
}
/**
* Get all media elements of a feed item.
*
* @param where Nodes to search in.
* @returns Media elements.
*/
function getMediaElements(where) {
	return getElementsByTagName("media:content", where).map((element) => {
		const { attribs } = element;
		const media = {
			medium: attribs["medium"],
			isDefault: !!attribs["isDefault"]
		};
		for (const attrib of MEDIA_KEYS_STRING) {
			const value = attribs[attrib];
			if (value) media[attrib] = value;
		}
		for (const [attrib, parse] of MEDIA_NUMBERS) {
			const value = attribs[attrib];
			if (value) media[attrib] = parse(value, 10);
		}
		if (attribs["expression"]) media.expression = attribs["expression"];
		return media;
	});
}
/**
* Get one element by tag name.
*
* @param tagName Tag name to look for
* @param node Node to search in
* @returns The element or null
*/
function getOneElement(tagName, node) {
	return getElementsByTagName(tagName, node, true, 1)[0];
}
/**
* Get the page an Atom feed or entry points to: the first `alternate` link
* (a link without `rel` is `alternate`, and RFC 4287 also writes it as an
* IANA URI), else the first link.
*
* @param nodes Children of the feed or entry.
* @returns The link's `href`, if any.
*/
function getAtomLink(nodes) {
	let first;
	for (const node of nodes) {
		if (!isTag(node) || node.name !== "link") continue;
		const { rel: relation } = node.attribs;
		if (!relation || relation === "alternate" || relation === ATOM_ALTERNATE) return node.attribs["href"];
		first ??= node;
	}
	return first?.attribs["href"];
}
/**
* Get the text content of an element with a certain tag name.
*
* @param tagName Tag name to look for.
* @param where Node to search in.
* @param shouldRecurse Whether to recurse into child nodes.
* @returns The text content of the element.
*/
function fetch(tagName, where, shouldRecurse = false) {
	return trimCopy(textContent(getElementsByTagName(tagName, where, shouldRecurse, 1)));
}
/**
* Trim the text of a feed field.
*
* @param text The text to trim.
* @returns The trimmed text.
*/
function trimCopy(text) {
	const trimmed = text.trim();
	return trimmed.length === text.length ? trimmed : ` ${trimmed}`.slice(1);
}
/**
* Adds a property to an object if it has a value.
*
* @param object Object to be extended.
* @param property Property name.
* @param tagName Tag name that contains the conditionally added property.
* @param where Element to search for the property.
* @param shouldRecurse Whether to recurse into child nodes.
*/
function addConditionally(object, property, tagName, where, shouldRecurse = false) {
	const value = fetch(tagName, where, shouldRecurse);
	if (value) object[property] = value;
}
/**
* Checks if an element is a feed root node.
*
* @param value The name of the element to check.
* @returns Whether an element is a feed root node.
*/
function isValidFeed(value) {
	return [
		"rss",
		"feed",
		"rdf:RDF"
	].includes(value);
}
var MEDIA_KEYS_STRING, MEDIA_NUMBERS, ATOM_ALTERNATE;
var init_feeds = __esmMin((() => {
	init_dist$3();
	init_legacy();
	init_stringify();
	MEDIA_KEYS_STRING = [
		"url",
		"type",
		"lang"
	];
	MEDIA_NUMBERS = [
		["fileSize", Number.parseInt],
		["bitrate", Number.parseFloat],
		["framerate", Number.parseFloat],
		["samplingrate", Number.parseFloat],
		["channels", Number.parseInt],
		["duration", Number.parseFloat],
		["height", Number.parseInt],
		["width", Number.parseInt]
	];
	ATOM_ALTERNATE = "http://www.iana.org/assignments/relation/alternate";
}));
//#endregion
//#region ../node_modules/.bun/domutils@4.1.2/node_modules/domutils/dist/helpers.js
/**
* Given an array of nodes, remove any member that is contained by another
* member.
*
* @category Helpers
* @param nodes Nodes to filter.
* @returns Remaining nodes that aren't contained by other nodes.
*/
function removeSubsets(nodes) {
	if (nodes.length < 2) return nodes;
	const members = new Set(nodes);
	const known = /* @__PURE__ */ new Map();
	let kept = 0;
	for (const node of members) {
		let ancestor = node.parent;
		while (ancestor && !members.has(ancestor) && !known.has(ancestor)) ancestor = ancestor.parent;
		const isContained = ancestor !== null && (members.has(ancestor) || known.get(ancestor) === true);
		for (let walked = node.parent; walked && walked !== ancestor; walked = walked.parent) known.set(walked, isContained);
		if (!isContained) {
			if (nodes[kept] !== node) nodes[kept] = node;
			kept++;
		}
	}
	if (kept !== nodes.length) nodes.length = kept;
	return nodes;
}
/**
* Compare the position of one node against another node in any other document,
* returning a bitmask with the values from {@link DocumentPosition}.
*
* Document order:
* > There is an ordering, document order, defined on all the nodes in the
* > document corresponding to the order in which the first character of the
* > XML representation of each node occurs in the XML representation of the
* > document after expansion of general entities. Thus, the document element
* > node will be the first node. Element nodes occur before their children.
* > Thus, document order orders element nodes in order of the occurrence of
* > their start-tag in the XML (after expansion of entities). The attribute
* > nodes of an element occur after the element and before its children. The
* > relative order of attribute nodes is implementation-dependent.
*
* Source:
* https://www.w3.org/TR/DOM-Level-3-Core/glossary.html#dt-document-order
*
* @category Helpers
* @param nodeA The first node to use in the comparison
* @param nodeB The second node to use in the comparison
* @returns A bitmask describing the input nodes' relative position.
*
* See https://dom.spec.whatwg.org/#dom-node-comparedocumentposition for
* a description of these values.
*/
function compareDocumentPosition(nodeA, nodeB) {
	if (nodeA === nodeB) return 0;
	const aParents = [];
	const bParents = [];
	let current = hasChildren(nodeA) ? nodeA : nodeA.parent;
	while (current) {
		aParents.push(current);
		current = current.parent;
	}
	current = hasChildren(nodeB) ? nodeB : nodeB.parent;
	while (current) {
		bParents.push(current);
		current = current.parent;
	}
	let a = aParents.length - 1;
	let b = bParents.length - 1;
	while (a >= 0 && b >= 0 && aParents[a] === bParents[b]) {
		a--;
		b--;
	}
	if (a === aParents.length - 1) return DocumentPosition.DISCONNECTED;
	const sharedParent = aParents[a + 1];
	const siblings = sharedParent.children;
	const aSibling = a >= 0 ? aParents[a] : nodeA;
	const bSibling = b >= 0 ? bParents[b] : nodeB;
	if (siblings.indexOf(aSibling) > siblings.indexOf(bSibling)) {
		if (sharedParent === nodeB) return DocumentPosition.FOLLOWING | DocumentPosition.CONTAINED_BY;
		return DocumentPosition.FOLLOWING;
	}
	if (sharedParent === nodeA) return DocumentPosition.PRECEDING | DocumentPosition.CONTAINS;
	return DocumentPosition.PRECEDING;
}
/**
* Sort an array of nodes based on their relative position in the document,
* removing any duplicate nodes. If the array contains nodes that do not belong
* to the same document, sort order is unspecified.
*
* @category Helpers
* @param nodes Array of DOM nodes.
* @returns Collection of unique nodes, sorted in document order.
*/
function uniqueSort(nodes) {
	const lastIndex = /* @__PURE__ */ new Map();
	for (let index = 0; index < nodes.length; index++) if (index in nodes) lastIndex.set(nodes[index], index);
	nodes = nodes.filter((node, index) => lastIndex.get(node) === index);
	if (nodes.length >= 32) {
		const roots = [];
		climb: for (const node of nodes) {
			let child = node;
			while (true) {
				const { parent } = child;
				if (parent === null) {
					roots.push(child);
					continue climb;
				}
				const known = lastIndex.get(parent);
				if (known !== void 0) {
					if (typeof known === "number") lastIndex.set(parent, known < 0 ? known - 1 : parent);
					else if (known !== parent) lastIndex.set(parent, -2);
					continue climb;
				}
				lastIndex.set(parent, child);
				child = parent;
			}
		}
		const sorted = [];
		const rootOf = /* @__PURE__ */ new Map();
		const stack = [];
		const links = [];
		walk: for (const root of roots) {
			let node = root;
			let next = lastIndex.get(root);
			while (true) {
				while (typeof next === "object" && next !== null && next !== node) {
					node = next;
					next = lastIndex.get(node);
				}
				if (next === void 0 || next === null) break walk;
				let count = Number.POSITIVE_INFINITY;
				if (typeof next === "number" && next < 0) count = -next;
				else {
					if (roots.length > 1) {
						rootOf.set(node, root);
						lastIndex.set(node, sorted.length);
					}
					sorted.push(node);
					if (next !== node) count = 0;
				}
				if (count > 0 && hasChildren(node)) {
					const { children } = node;
					const start = stack.length;
					for (let index = 0; count > 0 && index < children.length; index++) {
						const child = children[index];
						const link = lastIndex.get(child);
						if (link !== void 0) {
							if (link === null || child.parent !== node) break walk;
							lastIndex.set(child, null);
							stack.push(child);
							links.push(link);
							count--;
						}
					}
					for (let a = start, b = stack.length - 1; a < b; a++, b--) {
						const child = stack[a];
						stack[a] = stack[b];
						stack[b] = child;
						const link = links[a];
						links[a] = links[b];
						links[b] = link;
					}
				}
				const found = stack.pop();
				if (found === void 0) continue walk;
				node = found;
				next = links.pop();
			}
		}
		if (sorted.length === nodes.length) {
			if (roots.length === 1) return sorted;
			nodes.sort((a, b) => rootOf.get(a) === rootOf.get(b) ? lastIndex.get(a) - lastIndex.get(b) : 0);
			return nodes;
		}
	}
	nodes.sort((a, b) => {
		const relative = compareDocumentPosition(a, b);
		if (relative & DocumentPosition.PRECEDING) return -1;
		if (relative & DocumentPosition.FOLLOWING) return 1;
		return 0;
	});
	return nodes;
}
var DocumentPosition;
var init_helpers = __esmMin((() => {
	init_dist$3();
	(function(DocumentPosition) {
		DocumentPosition[DocumentPosition["DISCONNECTED"] = 1] = "DISCONNECTED";
		DocumentPosition[DocumentPosition["PRECEDING"] = 2] = "PRECEDING";
		DocumentPosition[DocumentPosition["FOLLOWING"] = 4] = "FOLLOWING";
		DocumentPosition[DocumentPosition["CONTAINS"] = 8] = "CONTAINS";
		DocumentPosition[DocumentPosition["CONTAINED_BY"] = 16] = "CONTAINED_BY";
	})(DocumentPosition || (DocumentPosition = {}));
}));
//#endregion
//#region ../node_modules/.bun/domutils@4.1.2/node_modules/domutils/dist/manipulation.js
/**
* Remove an element from the dom
*
* @category Manipulation
* @param element The element to be removed.
*/
function removeElement(element) {
	if (element.prev) element.prev.next = element.next;
	if (element.next) element.next.prev = element.prev;
	if (element.parent) {
		const childs = element.parent.children;
		const childsIndex = childs.lastIndexOf(element);
		if (childsIndex !== -1) childs.splice(childsIndex, 1);
	}
	element.next = null;
	element.prev = null;
	element.parent = null;
}
/**
* Check whether `node` is `target` itself or one of its ancestors.
*
* The walk up from `target` stops at `node`'s parent, and after as many steps
* as `node` has descendants, so it is bounded by the smaller of the two.
* Ancestors are read from the `parent` links, so the check covers linked
* trees: a cycle through a child passed to a domhandler constructor, which
* has no `parent` link, is not detected.
*
* @param node The potential ancestor.
* @param target The node to start from.
* @returns Whether `node` is `target` or one of its ancestors.
*/
function isInclusiveAncestor(node, target) {
	if (!("children" in node)) return node === target;
	let list = node.children;
	let index = 0;
	let pending;
	for (let current = target; current !== null && current !== node.parent; current = current.parent) {
		if (current === node) return true;
		if (index === list.length) {
			const next = pending?.pop();
			if (next === void 0) return false;
			list = next;
			index = 0;
		}
		const descendant = list[index++];
		if ("children" in descendant && descendant.children.length > 0) if (index === list.length) {
			list = descendant.children;
			index = 0;
		} else {
			pending ??= [];
			pending.push(descendant.children);
		}
	}
	return false;
}
/**
* Replace an element in the dom
*
* @category Manipulation
* @param element The element to be replaced.
* @param replacement The element to be added
*/
function replaceElement(element, replacement) {
	if (isInclusiveAncestor(replacement, element)) return;
	removeElement(replacement);
	replacement.prev = element.prev;
	if (replacement.prev) replacement.prev.next = replacement;
	replacement.next = element.next;
	if (replacement.next) replacement.next.prev = replacement;
	replacement.parent = element.parent;
	if (replacement.parent) {
		const { children } = replacement.parent;
		const elementIndex = children.lastIndexOf(element);
		if (elementIndex === -1) return;
		children[elementIndex] = replacement;
		element.parent = null;
	}
	element.prev = null;
	element.next = null;
}
/**
* Append a child to an element.
*
* @category Manipulation
* @param parent The element to append to.
* @param child The element to be added as a child.
*/
function appendChild(parent, child) {
	if (isInclusiveAncestor(child, parent)) return;
	removeElement(child);
	child.next = null;
	child.parent = parent;
	parent.children.push(child);
	if (parent.children.length > 1) {
		const sibling = parent.children[parent.children.length - 2];
		sibling.next = child;
		child.prev = sibling;
	} else child.prev = null;
}
/**
* Append an element after another.
*
* @category Manipulation
* @param element The element to append after.
* @param next The element be added.
*/
function append(element, next) {
	if (isInclusiveAncestor(next, element)) return;
	removeElement(next);
	const { parent } = element;
	const currentNext = element.next;
	next.next = currentNext;
	next.prev = element;
	element.next = next;
	next.parent = parent;
	if (currentNext) {
		currentNext.prev = next;
		if (parent) {
			const childs = parent.children;
			childs.splice(childs.lastIndexOf(currentNext), 0, next);
		}
	} else if (parent) parent.children.push(next);
}
/**
* Prepend a child to an element.
*
* @category Manipulation
* @param parent The element to prepend before.
* @param child The element to be added as a child.
*/
function prependChild(parent, child) {
	if (isInclusiveAncestor(child, parent)) return;
	removeElement(child);
	child.parent = parent;
	child.prev = null;
	parent.children.unshift(child);
	if (parent.children.length === 1) child.next = null;
	else {
		const [, sibling] = parent.children;
		sibling.prev = child;
		child.next = sibling;
	}
}
/**
* Prepend an element before another.
*
* @category Manipulation
* @param element The element to prepend before.
* @param previous The element to be added.
*/
function prepend(element, previous) {
	if (isInclusiveAncestor(previous, element)) return;
	removeElement(previous);
	const { parent } = element;
	if (parent) {
		const childs = parent.children;
		childs.splice(childs.indexOf(element), 0, previous);
	}
	if (element.prev) element.prev.next = previous;
	previous.parent = parent;
	previous.prev = element.prev;
	previous.next = element;
	element.prev = previous;
}
var init_manipulation = __esmMin((() => {}));
//#endregion
//#region ../node_modules/.bun/domutils@4.1.2/node_modules/domutils/dist/index.js
var dist_exports = /* @__PURE__ */ __exportAll({
	DocumentPosition: () => DocumentPosition,
	append: () => append,
	appendChild: () => appendChild,
	compareDocumentPosition: () => compareDocumentPosition,
	existsOne: () => existsOne,
	filter: () => filter,
	find: () => find,
	findAll: () => findAll,
	findOne: () => findOne,
	getAttributeValue: () => getAttributeValue,
	getChildren: () => getChildren,
	getElementById: () => getElementById,
	getElements: () => getElements,
	getElementsByClassName: () => getElementsByClassName,
	getElementsByTagName: () => getElementsByTagName,
	getElementsByTagType: () => getElementsByTagType,
	getFeed: () => getFeed,
	getInnerHTML: () => getInnerHTML,
	getName: () => getName,
	getOuterHTML: () => getOuterHTML,
	getParent: () => getParent,
	getSiblings: () => getSiblings,
	getText: () => getText,
	hasAttrib: () => hasAttrib,
	innerText: () => innerText,
	nextElementSibling: () => nextElementSibling,
	prepend: () => prepend,
	prependChild: () => prependChild,
	prevElementSibling: () => prevElementSibling,
	removeElement: () => removeElement,
	removeSubsets: () => removeSubsets,
	replaceElement: () => replaceElement,
	testElement: () => testElement,
	textContent: () => textContent,
	uniqueSort: () => uniqueSort
});
var init_dist = __esmMin((() => {
	init_feeds();
	init_helpers();
	init_legacy();
	init_manipulation();
	init_querying();
	init_stringify();
	init_traversal();
}));
//#endregion
export { init_feeds as i, init_dist as n, getFeed as r, dist_exports as t };
