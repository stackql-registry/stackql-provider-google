--- 
title: dns_keys
hide_title: false
hide_table_of_contents: false
keywords:
  - dns_keys
  - dns
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the dns_keys resource in the google dns service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>dns_keys</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="dns_keys" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dns.dns_keys" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Unique identifier for the resource; defined by the server (output only).</td>
</tr>
<tr>
    <td><CopyableCode code="algorithm" /></td>
    <td><code>string</code></td>
    <td>String mnemonic specifying the DNSSEC algorithm of this key. Immutable after creation time. (rsasha1, rsasha256, rsasha512, ecdsap256sha256, ecdsap384sha384)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTime" /></td>
    <td><code>string</code></td>
    <td>The time that this resource was created in the control plane. This is in RFC3339 text format. Output only.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the resource's function.</td>
</tr>
<tr>
    <td><CopyableCode code="digests" /></td>
    <td><code>array</code></td>
    <td>Cryptographic hashes of the DNSKEY resource record associated with this DnsKey. These digests are needed to construct a DS record that points at this DNS key. Output only.</td>
</tr>
<tr>
    <td><CopyableCode code="isActive" /></td>
    <td><code>boolean</code></td>
    <td>Active keys are used to sign subsequent changes to the ManagedZone. Inactive keys are still present as DNSKEY Resource Records for the use of resolvers validating existing signatures.</td>
</tr>
<tr>
    <td><CopyableCode code="keyLength" /></td>
    <td><code>integer (uint32)</code></td>
    <td>Length of the key in bits. Specified at creation time, and then immutable.</td>
</tr>
<tr>
    <td><CopyableCode code="keyTag" /></td>
    <td><code>integer (int32)</code></td>
    <td>The key tag is a non-cryptographic hash of the a DNSKEY resource record associated with this DnsKey. The key tag can be used to identify a DNSKEY more quickly (but it is not a unique identifier). In particular, the key tag is used in a parent zone's DS record to point at the DNSKEY in this child ManagedZone. The key tag is a number in the range [0, 65535] and the algorithm to calculate it is specified in RFC4034 Appendix B. Output only.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td> (default: dns#dnsKey)</td>
</tr>
<tr>
    <td><CopyableCode code="publicKey" /></td>
    <td><code>string</code></td>
    <td>Base64 encoded public half of this key. Output only.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>One of "KEY_SIGNING" or "ZONE_SIGNING". Keys of type KEY_SIGNING have the Secure Entry Point flag set and, when active, are used to sign only resource record sets of type DNSKEY. Otherwise, the Secure Entry Point flag is cleared, and this key is used to sign only resource record sets of other types. Immutable after creation time. (keySigning, zoneSigning)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Unique identifier for the resource; defined by the server (output only).</td>
</tr>
<tr>
    <td><CopyableCode code="algorithm" /></td>
    <td><code>string</code></td>
    <td>String mnemonic specifying the DNSSEC algorithm of this key. Immutable after creation time. (rsasha1, rsasha256, rsasha512, ecdsap256sha256, ecdsap384sha384)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTime" /></td>
    <td><code>string</code></td>
    <td>The time that this resource was created in the control plane. This is in RFC3339 text format. Output only.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the resource's function.</td>
</tr>
<tr>
    <td><CopyableCode code="digests" /></td>
    <td><code>array</code></td>
    <td>Cryptographic hashes of the DNSKEY resource record associated with this DnsKey. These digests are needed to construct a DS record that points at this DNS key. Output only.</td>
</tr>
<tr>
    <td><CopyableCode code="isActive" /></td>
    <td><code>boolean</code></td>
    <td>Active keys are used to sign subsequent changes to the ManagedZone. Inactive keys are still present as DNSKEY Resource Records for the use of resolvers validating existing signatures.</td>
</tr>
<tr>
    <td><CopyableCode code="keyLength" /></td>
    <td><code>integer (uint32)</code></td>
    <td>Length of the key in bits. Specified at creation time, and then immutable.</td>
</tr>
<tr>
    <td><CopyableCode code="keyTag" /></td>
    <td><code>integer (int32)</code></td>
    <td>The key tag is a non-cryptographic hash of the a DNSKEY resource record associated with this DnsKey. The key tag can be used to identify a DNSKEY more quickly (but it is not a unique identifier). In particular, the key tag is used in a parent zone's DS record to point at the DNSKEY in this child ManagedZone. The key tag is a number in the range [0, 65535] and the algorithm to calculate it is specified in RFC4034 Appendix B. Output only.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td> (default: dns#dnsKey)</td>
</tr>
<tr>
    <td><CopyableCode code="publicKey" /></td>
    <td><code>string</code></td>
    <td>Base64 encoded public half of this key. Output only.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>One of "KEY_SIGNING" or "ZONE_SIGNING". Keys of type KEY_SIGNING have the Secure Entry Point flag set and, when active, are used to sign only resource record sets of type DNSKEY. Otherwise, the Secure Entry Point flag is cleared, and this key is used to sign only resource record sets of other types. Immutable after creation time. (keySigning, zoneSigning)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-managed_zone"><code>managed_zone</code></a>, <a href="#parameter-dns_key_id"><code>dns_key_id</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a>, <a href="#parameter-digest_type"><code>digest_type</code></a></td>
    <td>Fetches the representation of an existing DnsKey.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-managed_zone"><code>managed_zone</code></a></td>
    <td><a href="#parameter-digest_type"><code>digest_type</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Enumerates DnsKeys to a ResourceRecordSet collection.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-dns_key_id">
    <td><CopyableCode code="dns_key_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dnsKeyId)</td>
</tr>
<tr id="parameter-managed_zone">
    <td><CopyableCode code="managed_zone" /></td>
    <td><code>string</code></td>
    <td> (wire: managedZone)</td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-client_operation_id">
    <td><CopyableCode code="client_operation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clientOperationId)</td>
</tr>
<tr id="parameter-digest_type">
    <td><CopyableCode code="digest_type" /></td>
    <td><code>string</code></td>
    <td> (wire: digestType)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Fetches the representation of an existing DnsKey.

```sql
SELECT
id,
algorithm,
creationTime,
description,
digests,
isActive,
keyLength,
keyTag,
kind,
publicKey,
type
FROM google.dns.dns_keys
WHERE project = '{{ project }}' -- required
AND managed_zone = '{{ managed_zone }}' -- required
AND dns_key_id = '{{ dns_key_id }}' -- required
AND client_operation_id = '{{ client_operation_id }}'
AND digest_type = '{{ digest_type }}'
;
```
</TabItem>
<TabItem value="list">

Enumerates DnsKeys to a ResourceRecordSet collection.

```sql
SELECT
id,
algorithm,
creationTime,
description,
digests,
isActive,
keyLength,
keyTag,
kind,
publicKey,
type
FROM google.dns.dns_keys
WHERE project = '{{ project }}' -- required
AND managed_zone = '{{ managed_zone }}' -- required
AND digest_type = '{{ digest_type }}'
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
