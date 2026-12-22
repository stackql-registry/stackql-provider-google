--- 
title: acls
hide_title: false
hide_table_of_contents: false
keywords:
  - acls
  - managedkafka
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the acls resource in the google managedkafka service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>acls</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="acls" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.managedkafka.acls" /></td></tr>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The name for the acl. Represents a single Resource Pattern. Structured like: projects/&#123;project&#125;/locations/&#123;location&#125;/clusters/&#123;cluster&#125;/acls/&#123;acl_id&#125; The structure of `acl_id` defines the Resource Pattern (resource_type, resource_name, pattern_type) of the acl. `acl_id` is structured like one of the following: For acls on the cluster: `cluster` For acls on a single resource within the cluster: `topic/&#123;resource_name&#125;` `consumerGroup/&#123;resource_name&#125;` `transactionalId/&#123;resource_name&#125;` For acls on all resources that match a prefix: `topicPrefixed/&#123;resource_name&#125;` `consumerGroupPrefixed/&#123;resource_name&#125;` `transactionalIdPrefixed/&#123;resource_name&#125;` For acls on all resources of a given type (i.e. the wildcard literal "*"): `allTopics` (represents `topic/*`) `allConsumerGroups` (represents `consumerGroup/*`) `allTransactionalIds` (represents `transactionalId/*`)</td>
</tr>
<tr>
    <td><CopyableCode code="aclEntries" /></td>
    <td><code>array</code></td>
    <td>Required. The ACL entries that apply to the resource pattern. The maximum number of allowed entries 100.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. `etag` is used for concurrency control. An `etag` is returned in the response to `GetAcl` and `CreateAcl`. Callers are required to put that etag in the request to `UpdateAcl` to ensure that their change will be applied to the same version of the acl that exists in the Kafka Cluster. A terminal 'T' character in the etag indicates that the AclEntries were truncated; more entries for the Acl exist on the Kafka Cluster, but can't be returned in the Acl due to repeated field limits.</td>
</tr>
<tr>
    <td><CopyableCode code="patternType" /></td>
    <td><code>string</code></td>
    <td>Output only. The ACL pattern type derived from the name. One of: LITERAL, PREFIXED.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The ACL resource name derived from the name. For cluster resource_type, this is always "kafka-cluster". Can be the wildcard literal "*".</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Output only. The ACL resource type derived from the name. One of: CLUSTER, TOPIC, GROUP, TRANSACTIONAL_ID.</td>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The name for the acl. Represents a single Resource Pattern. Structured like: projects/&#123;project&#125;/locations/&#123;location&#125;/clusters/&#123;cluster&#125;/acls/&#123;acl_id&#125; The structure of `acl_id` defines the Resource Pattern (resource_type, resource_name, pattern_type) of the acl. `acl_id` is structured like one of the following: For acls on the cluster: `cluster` For acls on a single resource within the cluster: `topic/&#123;resource_name&#125;` `consumerGroup/&#123;resource_name&#125;` `transactionalId/&#123;resource_name&#125;` For acls on all resources that match a prefix: `topicPrefixed/&#123;resource_name&#125;` `consumerGroupPrefixed/&#123;resource_name&#125;` `transactionalIdPrefixed/&#123;resource_name&#125;` For acls on all resources of a given type (i.e. the wildcard literal "*"): `allTopics` (represents `topic/*`) `allConsumerGroups` (represents `consumerGroup/*`) `allTransactionalIds` (represents `transactionalId/*`)</td>
</tr>
<tr>
    <td><CopyableCode code="aclEntries" /></td>
    <td><code>array</code></td>
    <td>Required. The ACL entries that apply to the resource pattern. The maximum number of allowed entries 100.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. `etag` is used for concurrency control. An `etag` is returned in the response to `GetAcl` and `CreateAcl`. Callers are required to put that etag in the request to `UpdateAcl` to ensure that their change will be applied to the same version of the acl that exists in the Kafka Cluster. A terminal 'T' character in the etag indicates that the AclEntries were truncated; more entries for the Acl exist on the Kafka Cluster, but can't be returned in the Acl due to repeated field limits.</td>
</tr>
<tr>
    <td><CopyableCode code="patternType" /></td>
    <td><code>string</code></td>
    <td>Output only. The ACL pattern type derived from the name. One of: LITERAL, PREFIXED.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The ACL resource name derived from the name. For cluster resource_type, this is always "kafka-cluster". Can be the wildcard literal "*".</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Output only. The ACL resource type derived from the name. One of: CLUSTER, TOPIC, GROUP, TRANSACTIONAL_ID.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-acls_id"><code>acls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the properties of a single acl.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the acls in a given cluster.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-acl_id"><code>acl_id</code></a></td>
    <td>Creates a new acl in the given project, location, and cluster.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-acls_id"><code>acls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the properties of a single acl.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-acls_id"><code>acls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an acl.</td>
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
<tr id="parameter-acls_id">
    <td><CopyableCode code="acls_id" /></td>
    <td><code>string</code></td>
    <td> (wire: aclsId)</td>
</tr>
<tr id="parameter-clusters_id">
    <td><CopyableCode code="clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clustersId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-acl_id">
    <td><CopyableCode code="acl_id" /></td>
    <td><code>string</code></td>
    <td> (wire: aclId)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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

Returns the properties of a single acl.

```sql
SELECT
name,
aclEntries,
etag,
patternType,
resourceName,
resourceType
FROM google.managedkafka.acls
WHERE locations_id = '{{ locations_id }}' -- required
AND clusters_id = '{{ clusters_id }}' -- required
AND acls_id = '{{ acls_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the acls in a given cluster.

```sql
SELECT
name,
aclEntries,
etag,
patternType,
resourceName,
resourceType
FROM google.managedkafka.acls
WHERE locations_id = '{{ locations_id }}' -- required
AND clusters_id = '{{ clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new acl in the given project, location, and cluster.

```sql
INSERT INTO google.managedkafka.acls (
data__aclEntries,
data__etag,
data__name,
locations_id,
clusters_id,
projectsId,
acl_id
)
SELECT 
'{{ aclEntries }}',
'{{ etag }}',
'{{ name }}',
'{{ locations_id }}',
'{{ clusters_id }}',
'{{ projectsId }}',
'{{ acl_id }}'
RETURNING
name,
aclEntries,
etag,
patternType,
resourceName,
resourceType
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: acls
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the acls resource.
    - name: clusters_id
      value: "{{ clusters_id }}"
      description: Required parameter for the acls resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the acls resource.
    - name: aclEntries
      description: |
        Required. The ACL entries that apply to the resource pattern. The maximum number of allowed entries 100.
      value:
        - host: "{{ host }}"
          operation: "{{ operation }}"
          permissionType: "{{ permissionType }}"
          principal: "{{ principal }}"
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. \`etag\` is used for concurrency control. An \`etag\` is returned in the response to \`GetAcl\` and \`CreateAcl\`. Callers are required to put that etag in the request to \`UpdateAcl\` to ensure that their change will be applied to the same version of the acl that exists in the Kafka Cluster. A terminal 'T' character in the etag indicates that the AclEntries were truncated; more entries for the Acl exist on the Kafka Cluster, but can't be returned in the Acl due to repeated field limits.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name for the acl. Represents a single Resource Pattern. Structured like: projects/{project}/locations/{location}/clusters/{cluster}/acls/{acl_id} The structure of \`acl_id\` defines the Resource Pattern (resource_type, resource_name, pattern_type) of the acl. \`acl_id\` is structured like one of the following: For acls on the cluster: \`cluster\` For acls on a single resource within the cluster: \`topic/{resource_name}\` \`consumerGroup/{resource_name}\` \`transactionalId/{resource_name}\` For acls on all resources that match a prefix: \`topicPrefixed/{resource_name}\` \`consumerGroupPrefixed/{resource_name}\` \`transactionalIdPrefixed/{resource_name}\` For acls on all resources of a given type (i.e. the wildcard literal "*"): \`allTopics\` (represents \`topic/*\`) \`allConsumerGroups\` (represents \`consumerGroup/*\`) \`allTransactionalIds\` (represents \`transactionalId/*\`)
    - name: acl_id
      value: "{{ acl_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the properties of a single acl.

```sql
UPDATE google.managedkafka.acls
SET 
data__aclEntries = '{{ aclEntries }}',
data__etag = '{{ etag }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND clusters_id = '{{ clusters_id }}' --required
AND acls_id = '{{ acls_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
aclEntries,
etag,
patternType,
resourceName,
resourceType;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes an acl.

```sql
DELETE FROM google.managedkafka.acls
WHERE locations_id = '{{ locations_id }}' --required
AND clusters_id = '{{ clusters_id }}' --required
AND acls_id = '{{ acls_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
